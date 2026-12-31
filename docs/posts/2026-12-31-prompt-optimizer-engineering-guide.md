---
title: 手写轻量级提示词优化与 A/B 评测工作台（PromptCraft）：SSE 流式解析、LCS Diff 与并发控制实战
date: 2026-12-31 15:42:00
tags:
  - AI
  - Prompt Engineering
  - Vue 3
  - TypeScript
  - SSE
description: 从零实现一套纯前端提示词工程工作台 PromptCraft：涵盖零依赖 OpenAI SSE 流式分包解析、LCS 行级 Diff 引擎、动态变量模板、控制变量法并发 A/B 评测，以及 Vitest 单测与 GitHub Pages / Docker 双部署方案。
---

# 手写轻量级提示词优化与 A/B 评测工作台（PromptCraft）：SSE 流式解析、LCS Diff 与并发控制实战

在日常研发中，写提示词最容易陷入低效循环：在聊天窗口里东改一句西改一句，既看不清和上一版到底改了哪几行，也没办法在同一测试样例下横向验证「优化后到底有没有比原版更稳」。

与其依赖重型平台或把内部 API Key 交给第三方托管页面，不如用自己最熟悉的 **Vue 3 + TypeScript + Vite** 做一个**零后端、全本地持久化、可直连任意 OpenAI 兼容网关**的轻量级工作台——这就是 [**PromptCraft**](https://github.com/haiyingshi/prompt-craft)。

- **项目源码**：[https://github.com/haiyingshi/prompt-craft](https://github.com/haiyingshi/prompt-craft)
- **在线体验**：[https://haiyingshi.github.io/prompt-craft/](https://haiyingshi.github.io/prompt-craft/)

下面结合仓库中的真实源码，从架构划分、核心引擎实现、测试覆盖到多环境接入做一次完整拆解。

---

## 一、整体架构：纯前端零后端与职责分层

PromptCraft 定位于「轻量、透明、可扩展」，整个生产包 Gzip 后仅约 **41 KB**，无重型 UI 组件库与外部 Diff/SDK 依赖，核心设计原则有三条：

1. **密钥不出浏览器**：所有模型连接与 API Key 仅存在本地 `localStorage`，请求由浏览器直接发往目标 OpenAI 兼容端点（企业内网网关、DeepSeek、智谱或本机 `llama.cpp`）。
2. **协议极简统一**：统一基于标准 `/v1/models` 与 `/v1/chat/completions`（SSE 流式），新增任何兼容模型服务都不需要改代码。
3. **逻辑与视图解耦**：SSE 解析、LCS Diff、变量提取全部抽为纯函数工具，由统一 Composable 状态机驱动页面，方便单独写单元测试。

![PromptCraft 纯前端架构：零后端、SSE 流式编排与并发评测](/images/prompt-optimizer/optimizer-architecture.svg)

仓库目录结构非常克制，每个文件只负责单一职责：

```text
prompt-craft/
├── src/
│   ├── composables/usePromptWorkbench.ts  # 核心状态机（连接管理 / 流式优化 / 并发 A/B）
│   ├── utils/sse.ts                       # 零依赖 OpenAI SSE 流式解析与中断控制
│   ├── utils/diff.ts                      # 纯 TypeScript LCS 行级 Diff 引擎
│   ├── utils/variables.ts                 # {{variable}} 模板提取与安全渲染
│   ├── presets/templates.ts               # 5 套工程向 Meta-Prompt 与快捷示例
│   ├── components/
│   │   ├── ProviderModal.vue              # 多连接配置、/v1/models 自动拉取与测速
│   │   ├── DiffViewer.vue                 # 红绿行号 Diff 视图
│   │   └── ABPlayground.vue               # 并发 A/B 流式对照区
│   ├── App.vue
│   └── style.css
├── tests/core.test.ts                     # Vitest 核心单元测试
├── Dockerfile                             # 可选 Nginx 静态镜像
└── .github/workflows/deploy.yml           # 测试 + 构建 + GitHub Pages 自动发布
```

---

## 二、核心模块一：零依赖 OpenAI SSE 流式解析与中断控制

浏览器直接对接大模型流式接口时，最常踩三个坑：**TCP 拆包导致单个 JSON 帧被截断、思考类模型把内容放在 `reasoning_content` 字段、以及切换任务或点击停止时旧流未及时中止造成内容串写**。

在 [src/utils/sse.ts](https://github.com/haiyingshi/prompt-craft/blob/main/src/utils/sse.ts) 中，我们将缓冲区拆帧逻辑单独提炼为纯函数 `parseSSEBuffer`：

```ts
export function parseSSEBuffer(buffer: string): {
  events: ParsedSSEDelta[]
  rest: string
} {
  const normalized = buffer.replace(/\r\n/g, '\n')
  const frames = normalized.split('\n\n')
  const rest = frames.pop() ?? ''
  const events: ParsedSSEDelta[] = []

  for (const frame of frames) {
    const dataLines = frame
      .split('\n')
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trim())

    if (dataLines.length === 0) continue
    const payload = dataLines.join('\n')

    if (payload === '[DONE]') {
      events.push({ content: '', reasoning: '', done: true })
      continue
    }

    try {
      const parsed = JSON.parse(payload)
      const delta = parsed?.choices?.[0]?.delta
      if (!delta) continue
      const content = typeof delta.content === 'string' ? delta.content : ''
      const reasoning =
        typeof delta.reasoning_content === 'string' ? delta.reasoning_content : ''
      if (content || reasoning) {
        events.push({ content, reasoning, done: false })
      }
    } catch {
      // 忽略网关发送的非标准心跳或注释帧
    }
  }

  return { events, rest }
}
```

几个关键细节保证了跨网关兼容性：
- **残留帧拼接**：每次 `split('\n\n')` 后把末尾未闭合的 `rest` 留到下一次 `TextDecoder` 读入继续拼接，流结束时再补一次尾部 flush，避免最后一个字丢失。
- **思考流分离**：同时解析 `delta.content` 与 `delta.reasoning_content`，在 A/B 对照卡片里把思考过程放进折叠 `<details>` 面板，避免污染正文。
- **非流式兜底**：部分企业网关会忽略 `stream: true` 直接返回 `application/json`，`streamChatCompletion` 自动识别响应头并降级为一次性提取。
- **资源清理**：通过 `AbortController` 绑定每次请求，在 `finally` 中释放 `reader.releaseLock()`，用户随时点击「停止生成」不会产生悬挂状态。

---

## 三、核心模块二：动态模板变量与零依赖 LCS 行级 Diff

把提示词真正沉淀成复用资产，必须把**稳定指令**和**变化输入**拆开。同时，在模型自动改写提示词后，开发者需要一眼确认：**模型有没有擅自删掉我的硬约束，或者改坏了占位符？**

### 1. 安全变量提取与渲染（[src/utils/variables.ts](https://github.com/haiyingshi/prompt-craft/blob/main/src/utils/variables.ts)）

```ts
const VAR_PATTERN = /\{\{\s*([a-zA-Z0-9_\u4e00-\u9fa5-]+)\s*\}\}/g

export function extractVariables(template: string): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  let match: RegExpExecArray | null

  VAR_PATTERN.lastIndex = 0
  while ((match = VAR_PATTERN.exec(template)) !== null) {
    const name = match[1]
    if (!seen.has(name)) {
      seen.add(name)
      result.push(name)
    }
  }
  return result
}

export function renderTemplate(template: string, values: Record<string, string>): string {
  return template.replace(VAR_PATTERN, (full, name: string) => {
    const val = values[name]
    return val !== undefined && val !== '' ? val : full
  })
}
```

这里故意在变量未填值时**原样保留 `{{var}}`**，而不是静默替换成空字符串——这样在 A/B 对照测试时一旦漏填某个字段，能立刻暴露问题。

### 2. 零依赖 LCS 行级 Diff（[src/utils/diff.ts](https://github.com/haiyingshi/prompt-craft/blob/main/src/utils/diff.ts)）

提示词文本通常在几十到两百行以内，直接用经典动态规划求解最长公共子序列（LCS）即可在毫秒级得到精确的行级增删结果，无需引入几十 KB 的第三方 Diff 包：

```ts
export function computeLineDiff(before: string, after: string): DiffLine[] {
  const a = before ? before.replace(/\r\n/g, '\n').split('\n') : []
  const b = after ? after.replace(/\r\n/g, '\n').split('\n') : []
  const m = a.length
  const n = b.length

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0))
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  // 双指针回溯生成带新旧行号的 DiffLine[]
  // 完整实现见 src/utils/diff.ts
}
```

配合 [DiffViewer.vue](https://github.com/haiyingshi/prompt-craft/blob/main/src/components/DiffViewer.vue) 展示 `+N 新增行 / -M 删除行` 徽标与双栏行号，审校一版改写只需几秒钟。

---

## 四、核心模块三：同模型并发 A/B 对照评测闭环

判断提示词改写有没有产生真实收益，核心方法是**控制变量法**：固定同一个模型、相同的 `temperature` 和同一份测试样例，唯一变量只有系统提示词本身。

![PromptCraft 提示词迭代与 A/B 控制变量闭环](/images/prompt-optimizer/prompt-eval-loop.svg)

在 [src/composables/usePromptWorkbench.ts](https://github.com/haiyingshi/prompt-craft/blob/main/src/composables/usePromptWorkbench.ts) 中，`runABComparison` 通过共享单个 `AbortController` 与 `Promise.all` 并发执行 A/B 两组流式请求：

```ts
async function runABComparison() {
  const provider = activeProvider.value
  if (!provider || !rawPrompt.value.trim() || !optimizedPrompt.value.trim()) return

  stopAB()
  abAbortController = new AbortController()
  const signal = abAbortController.signal

  const renderedRaw = renderTemplate(rawPrompt.value, variableValues.value)
  const renderedOpt = renderTemplate(optimizedPrompt.value, variableValues.value)
  const inputText = testInput.value.trim() || '请直接按提示词要求输出结果。'

  const runSlot = async (systemPrompt: string, slotRef: typeof abLeft) => {
    try {
      const res = await streamChatCompletion({
        provider,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: inputText }
        ],
        signal,
        onDelta: ({ content, reasoning }) => {
          if (content) slotRef.value.output += content
          if (reasoning) slotRef.value.reasoning += reasoning
        }
      })
      slotRef.value.durationMs = res.durationMs
      slotRef.value.status = 'done'
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') slotRef.value.status = 'idle'
      else {
        slotRef.value.status = 'error'
        slotRef.value.error = (err as Error)?.message || '执行失败'
      }
    }
  }

  await Promise.all([
    runSlot(renderedRaw, abLeft),
    runSlot(renderedOpt, abRight)
  ])
}
```

这套闭环还包含两个提升日常效率的细节：
- **基于反馈的多轮微调（`runOptimize('refine')`）**：如果 A/B 对照发现优化稿输出偏长或格式未对齐，直接在右侧底部输入一句反馈（例如「输出压缩到 150 字以内，改为 Markdown 表格」），状态机会携带「原始提示词 + 上一版结果 + 微调要求」发起增量改写。
- **自动版本快照**：每次优化与微调成功后自动写入最近 30 条版本记录（含时间、模型名与微调备注），点击顶部 `v1 / v2 / v3` 标签即可瞬间回滚对比。

---

## 五、内置工程 Meta-Prompt 与单元测试保障

为了避免自动优化产出冗长空洞的「世界顶级大师」套话，[src/presets/templates.ts](https://github.com/haiyingshi/prompt-craft/blob/main/src/presets/templates.ts) 预置了 5 套克制的工程向 Meta-Prompt，且全部在界面「Meta-Prompt」标签页中透明开放编辑：

| 策略模板 | 核心优化重点 | 典型适用场景 |
| :--- | :--- | :--- |
| **通用结构化精炼** | 拆解 `# Role / # Objective / # Constraints / # Output Format`，强制保留原 `{{变量}}` | 日常复杂任务指令重构 |
| **前端与代码审计** | 禁止臆测未提供的外部代码，按 `P0 / P1 / P2` 分级输出位置与最小补丁 | Git Diff Review、故障排查 |
| **技术文档写作** | 强制按「背景 → 架构 → 核心代码 → 避坑」展开，剔除空泛口号 | 技术博客、团队规范沉淀 |
| **精准双语翻译** | 保留专有名词与代码块/Markdown 结构，消除生硬翻译腔 | 英文官方文档、RFC 翻译 |
| **严格 JSON 契约输出** | 显式定义字段类型与缺失兜底值，禁止包裹多余解释文本 | 工作流节点、程序化解析 |

同时在 [tests/core.test.ts](https://github.com/haiyingshi/prompt-craft/blob/main/tests/core.test.ts) 中用 Vitest 对三个无副作用核心模块做了单测保护，并在 GitHub Actions 流水线里设为发布前必过关卡：

```bash
pnpm test
# ✓ tests/core.test.ts (4 tests) — 覆盖中英文变量提取、未填值保留、LCS Diff 统计、SSE 跨包解析与 [DONE]
```

---

## 六、本地运行、模型接入与常见问题排查

### 1. 本地启动与生产部署

```bash
git clone https://github.com/haiyingshi/prompt-craft.git
cd prompt-craft
pnpm install
pnpm dev      # 默认监听 http://127.0.0.1:5178
```

若需要私有容器部署，仓库已内置多阶段 [Dockerfile](https://github.com/haiyingshi/prompt-craft/blob/main/Dockerfile) 与 [nginx.conf](https://github.com/haiyingshi/prompt-craft/blob/main/nginx.conf)：

```bash
docker build -t prompt-craft .
docker run -d -p 127.0.0.1:8081:80 --name prompt-craft prompt-craft
```

### 2. 接入任意 OpenAI 兼容模型（内网网关 / 云端 / 本地）

打开右上角「模型连接」弹窗，新建连接并按以下参数填写即可：
- **企业内网网关（AxonHub / One API / New API 等）**：Base URL 填 `http://<网关地址>/v1`，填入个人 API Key，点击「**↻ 拉取 /v1/models**」即可列出全部可用模型并测试延迟。
- **DeepSeek / 智谱 / OpenAI**：点击弹窗顶部的快捷预设按钮自动填充 Base URL，填入 Key 并测速。
- **本地模型（llama.cpp / Ollama）**：Base URL 填 `http://127.0.0.1:11434/v1`，API Key 留空或填 `local`。

### 3. 排查清单

1. **HTTPS 在线页无法直连 HTTP 内网地址（Mixed Content）**：浏览器安全策略会拦截从 `https://haiyingshi.github.io/prompt-craft/` 发往 `http://192.168.x.x` 或 `http://127.0.0.1` 的明文请求；对接内网或本机 HTTP 接口时请使用本地 `pnpm dev` 或 Docker HTTP 实例。
2. **浏览器报错 `Failed to fetch` / CORS**：检查目标 API 网关是否放行了 `Access-Control-Allow-Origin`，以及本机系统代理是否误拦截了 `127.0.0.1` / `192.168.*` 内网段。
3. **测试连接返回 `400 Bad Request`**：部分聚合网关列表中包含未开通上游渠道的模型 ID，点「测试连接」验证返回延迟与 `OK` 回复后再设为默认模型。
