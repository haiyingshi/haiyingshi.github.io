---
title: Prompt Optimizer 工程化实战：变量模板设计、多模型竞技场评测与 MCP / Docker 自托管
date: 2026-12-31 15:42:00
tags:
  - AI
  - Prompt Engineering
  - Prompt Optimizer
  - MCP
  - Docker
description: 从提示词资产化视角深度拆解 Prompt Optimizer 的工程用法：涵盖 Docker Compose 与 Caddy 安全自托管、结构化变量模板设计、多模型竞技场控制变量评测，以及通过 MCP Server 将提示词资产接入 Cherry Studio、Codex 与 IDE。
---

# Prompt Optimizer 工程化实战：变量模板设计、多模型竞技场评测与 MCP / Docker 自托管

在实际研发中，很多人写提示词的方式仍停留在「临时敲一段话 → 效果不满意就东改一句西改一句 → 换个任务又重写一遍」。这种做法有三个硬伤：**改完不知道有没有真的变好、换个模型表现剧烈波动、沉淀不下来可团队复用的版本资产**。

**Prompt Optimizer** 把提示词从「一次性聊天文本」改造成了**可迭代、可变量化、可横向对比、可通过 MCP 跨工具复用的工程资产**。下面结合自托管部署、模板设计与多模型评测，梳理一套完整的工程落地方案。

---

## 一、整体架构与四种运行形态选型

Prompt Optimizer 本身采用本地优先的数据架构（提示词资产、收藏与历史默认存储在本地），同时支持四种接入形态，底层共用同一套优化与评测引擎：

![Prompt Optimizer 全链路架构：多端接入、评测引擎与 MCP 资产复用](/images/prompt-optimizer/optimizer-architecture.svg)

不同使用场景下的形态选型建议：

| 运行形态 | 优势与特点 | 适用场景 |
| :--- | :--- | :--- |
| **桌面客户端** | 本地落盘，天然绕开浏览器 CORS 限制，直连本地 Ollama 或任意中转 API | 个人主力开发机高频调优 |
| **Docker 自托管 Web** | 跨电脑/手机浏览器随时打开，支持访问密码保护与服务端代理防跨域 | 个人云服务器（如 4C4G 轻量机）或小团队共享 |
| **Chrome 浏览器扩展** | 在网页对话框旁边随手打开润色、调用收藏模板 | 日常网页端写作与快速改写 |
| **MCP Server（`stdio`）** | 让 Codex、Cursor、Cherry Studio 直接调用你的提示词优化器与历史资产 | 把提示词调优无缝嵌入 Coding Agent 工作流 |

---

## 二、生产级 Docker 自托管与安全加固

如果希望在自己的云服务器上部署一套长期可用的私有实例，推荐使用 **Docker Compose + Caddy 反向代理**，并严格限制端口只监听本机回环地址，防止 API Key 暴露在公网上。

### 1. `docker-compose.yml` 与 `.env` 配置

```yaml
services:
  prompt-optimizer:
    image: linshen/prompt-optimizer:latest
    container_name: prompt-optimizer
    restart: unless-stopped
    ports:
      - "127.0.0.1:8081:80"
    environment:
      # 访问门禁密码（部署在公网服务器时务必配置）
      - ACCESS_PASSWORD=${ACCESS_PASSWORD}
      # 预置常用模型服务（也可在 Web UI 内单独填写，仅存本地浏览器）
      - VITE_DEEPSEEK_API_KEY=${DEEPSEEK_API_KEY}
      - VITE_OPENAI_API_KEY=${OPENAI_API_KEY}
      - VITE_CUSTOM_API_BASE_URL=${CUSTOM_API_BASE_URL}
      - VITE_CUSTOM_API_KEY=${CUSTOM_API_KEY}
      - VITE_CUSTOM_API_MODEL=${CUSTOM_API_MODEL}
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://127.0.0.1:80/ > /dev/null || exit 1"]
      interval: 30s
      timeout: 5s
      retries: 3
```

对应的 `.env`（加入 `.gitignore`，权限设为 `600`）：

```bash
ACCESS_PASSWORD=换成高强度随机密码
DEEPSEEK_API_KEY=sk-xxxxxxxx
OPENAI_API_KEY=
# 如需连接宿主机或内网 Ollama：
CUSTOM_API_BASE_URL=http://host.docker.internal:11434/v1
CUSTOM_API_KEY=ollama
CUSTOM_API_MODEL=qwen2.5:7b
```

### 2. 安全访问方式二选一

- **已有已备案域名**：在 Caddyfile 中增加反向代理并自动签发 HTTPS：
  ```text
  prompt.yourdomain.com {
      reverse_proxy 127.0.0.1:8081
  }
  ```
- **暂无域名或仅个人内网使用**：直接通过 SSH 本地端口转发访问，公网防火墙无需放行 `8081` 端口：
  ```bash
  ssh -L 8081:127.0.0.1:8081 user@your-server-ip
  # 随后在本地浏览器打开 http://127.0.0.1:8081
  ```

---

## 三、进阶实战一：三套高复用工程变量模板

把高频研发任务写成**变量模板**，是把 Prompt Optimizer 用出复利的关键。核心思路是：**稳定部分固化成 Role / Constraints / Output Schema，变化部分抽成 `{{variable}}`**。

### 模板 1：Git Diff 风险审计（代码 Review 专用）

```markdown
# Role
你是一名专注 {{tech_stack}} 的资深代码审查工程师。

# Objective
仅针对下方 Git Diff 进行上线前风险审计，重点排查：{{audit_focus}}。

# Hard Constraints
1. 严禁臆测未出现在 Diff 中的外部实现；上下文不足时明确标注「需核实调用方」。
2. 忽略主观代码风格争论，只输出可能引发线上故障、内存泄漏、数据错乱或安全隐患的问题。
3. 每条发现必须附带：等级（P0 阻断 / P1 高危 / P2 建议）、`文件:行号`、触发条件与最小修复补丁。

# Output Format
先输出汇总表格（等级 | 位置 | 风险简述），再逐条给出根因与修复代码；无实质问题时仅回复「未发现高风险缺陷」。

# Diff
{{git_diff}}
```

### 模板 2：接口文档转严格 TypeScript 类型与校验 Schema

```markdown
# Role
你是一名注重类型安全的 TypeScript 工程师。

# Task
根据以下接口文档，生成可直接放入前端项目 `src/api/` 的代码：
1. 请求入参接口与响应出参接口（命名风格：{{naming_style}}，禁止使用 `any`）；
2. 嵌套对象与枚举值需拆分为独立 `export interface` / `export type`；
3. 为所有字段补充来自文档的 JSDoc 注释，明确区分必填与可选（`?`）。

# Constraints
- 不编造文档中未出现的字段；
- 若文档字段类型存在歧义（例如 ID 未标明 `string` 还是 `number`），在代码顶部以 `// TODO` 集中列出。

# API Document
{{api_doc}}
```

### 模板 3：线上异常日志根因分析

```markdown
# Role
你是一名生产环境故障排障工程师。

# Input Context
- 运行环境：{{runtime_env}}
- 变更背景：{{recent_change}}
- 原始报错堆栈：
{{error_stack}}

# Output Requirements
严格按以下 4 节输出，拒绝泛泛而谈：
1. **直接触发点**：定位报错第一现场与最可疑的 2 个根因假设（按概率排序）；
2. **最小验证命令**：给出 2~3 条可直接执行的排查命令或日志检索关键词；
3. **止血方案**：先恢复业务的临时措施；
4. **根治改造**：代码或配置层面的长期修复点。
```

---

## 四、进阶实战二：用控制变量法做多模型竞技场评测

在 Prompt Optimizer 的**优化对照区**与**竞技场（Arena）**中，判断一版提示词有没有真的变好，要遵循控制变量法：

![控制变量法评测闭环：从粗糙草稿到稳定可用的生产模板](/images/prompt-optimizer/prompt-eval-loop.svg)

实操步骤如下：

1. **准备 3 份固定测试样例**：1 份常规样例、1 份边界/脏数据样例（如缺字段、超长日志）、1 份容易触发幻觉的对抗样例。
2. **先单模型测优化前后**：固定同一个模型和 `temperature = 0.2`，左列跑原 Prompt、右列跑优化后 Prompt，检查三项硬指标：
   - 是否严格遵守了输出格式（如 Markdown 表格或 JSON Schema 未夹杂多余废话）；
   - 是否出现了编造字段或越权修改；
   - 输出长度是否紧凑、无明显水分。
3. **再多模型横向跑竞技场**：将定稿模板同时喂给 DeepSeek、Claude 与本地 7B/14B 模型，直接对比指令遵循度与响应延迟——往往能发现哪些日常任务完全可以用低成本模型替代，把贵模型留给真正复杂的推理场景。
4. **冻结版本并收藏**：确认三份样例全通过后存入收藏夹并记录版本号，后续任何改动都走同样 3 份样例回归验证。

---

## 五、进阶实战三：通过 MCP Server 把提示词资产接入日常开发工具

Prompt Optimizer 官方提供了标准 `stdio` 模式的 MCP Server（`@prompt-optimizer/mcp-server`），无需重复复制粘贴，即可在 Cherry Studio、Codex、Cursor 或 Claude 客户端中直接调用优化引擎和已收藏模板。

在支持 MCP 的客户端配置中加入：

```json
{
  "mcpServers": {
    "prompt-optimizer": {
      "command": "npx",
      "args": ["-y", "@prompt-optimizer/mcp-server"],
      "env": {
        "MCP_DEFAULT_MODEL_PROVIDER": "deepseek",
        "DEEPSEEK_API_KEY": "sk-替换为你的密钥"
      }
    }
  }
}
```

接入后，在 IDE 或桌面对话窗口里可以直接触发如下工作流：
- 写复杂 Agent 技能或系统规则前，先让工具调用 `prompt-optimizer` 做一轮结构化审校与约束补全；
- 针对关键业务提示词，要求同一模型并排跑优化前后对比，再把通过验证的版本落盘到仓库规则文件中。

---

## 六、常见问题排查与避坑清单

1. **网页版直连自定义模型接口报 CORS 跨域错误**
   - 根因：多数模型服务商未对第三方浏览器域名放行 `Access-Control-Allow-Origin`。
   - 解决：优先使用**桌面客户端**，或在 **Docker 自托管版** 中开启内置代理模式由容器服务端代发请求。
2. **过度优化导致 Prompt 变得冗长、输出全是空洞套话**
   - 根因：多轮自动优化容易不断叠加「你是一位世界顶级大师」「请深呼吸逐步思考」等冗余修饰。
   - 解决：每次优化后主动删减空洞角色包装，只保留**明确的任务边界、禁止事项与输出格式约束**，并立刻在对照区检验精简版是否更准。
3. **变量占位符没有被替换，模型直接原样输出 `{{diff_content}}`**
   - 根因：变量模式未开启，或变量名含多余空格/大小写不一致。
   - 解决：统一采用小写下划线命名（如 `{{api_doc}}`），并在测试面板确认每个变量均已绑定具体输入值。
4. **公网 Docker 部署忘记配 `ACCESS_PASSWORD` 导致 API 额度被刷**
   - 根因：容器内预置了服务端 Key 且端口暴露公网。
   - 解决：强制设置强密码 `ACCESS_PASSWORD`，容器仅绑定 `127.0.0.1`，并配合反向代理限流或 SSH 隧道访问。
5. **在竞技场频繁做多轮长上下文对比导致 Token 成本陡增**
   - 根因：同时开 3~4 列模型并携带超长历史消息做微调。
   - 解决：前期调结构时用短样例 + 单模型快速收敛，只在最后定稿阶段拉多模型跑一次横向验收。

---

## 小结

Prompt Optimizer 的真正价值不在于「自动把一句话扩写成 500 字」，而在于把提示词编写纳入**变量化、可对照评测、可版本沉淀、可经 MCP 跨端复用**的工程体系。只要沉淀出 5~10 套经过真实用例验证的核心模板，日常 AI 输出的稳定度就会产生质的飞跃。
