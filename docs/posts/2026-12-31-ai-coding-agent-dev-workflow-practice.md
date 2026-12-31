---
title: 小白也能上手的 AI 编程实战指南：从零配置 Codex、DeepSeek、Skills 与本地模型
date: 2026-12-31 14:30:00
tags:
  - AI
  - 新手入门
  - Codex
  - DeepSeek
  - AI Agent
description: 面向零基础新手的手把手 AI 编程教程：用大白话讲透大模型、Codex、DeepSeek、Skills、MCP 与本地推理，附完整安装命令、配置文件模板、可直接运行的 Node.js 示例和新手避坑指南。
---

# 小白也能上手的 AI 编程实战指南：从零配置 Codex、DeepSeek、Skills 与本地模型

很多刚接触 AI 编程的同学都有同一种困惑：网上的文章动不动就甩出一堆英文词——`Codex`、`DeepSeek`、`Agent`、`Skills`、`MCP`、`Ollama`、`RAG`……看完一头雾水，合上网页还是不知道**第一步该装什么、命令敲在哪里、配置文件怎么写**。

这篇教程完全面向新手，不讲虚的概念，直接带你**从零开始一步步配环境、跑通第一个终端 AI 编程任务、写自己的规则与技能文件、在本地免费跑起 DeepSeek 模型，并避开最常见的 6 个坑**。

---

## 一、先用 3 分钟把这 6 个高频词彻底搞懂

在动手之前，先别被术语吓到。你可以把 AI 编程想象成**「请一位程序员助理来你的电脑上干活」**：

| 术语 | 大白话解释 | 生活类比 |
| :--- | :--- | :--- |
| **大模型（如 DeepSeek、GPT）** | 负责思考、写代码、回答问题的「大脑」 | 厨师本人的大脑和厨艺 |
| **Coding Agent（如 Codex）** | 能直接在你电脑终端里**看文件、改代码、跑命令**的执行外壳 | 站在厨房里能拿刀切菜、开火炒菜的手脚 |
| **规则文件（如 `AGENTS.md`）** | 放在项目根目录的「注意事项」，告诉 AI 这个项目怎么写代码 | 贴在厨房墙上的《后厨卫生与配料标准》 |
| **Skill（技能文件）** | 针对某一类重复任务的「操作手册」，用到时才翻开看 | 某一道招牌菜的《标准菜谱》 |
| **MCP（模型上下文协议）** | 让 AI 标准化连接外部工具（数据库、浏览器、文档等）的统一接口 | 厨房里统一的电源插座，插上什么电器就能用 |
| **Ollama（本地运行工具）** | 把开源模型下载到自己电脑上，断网也能免费运行的工具 | 自己在家做饭，不用每次点外卖付 API 费用 |

搞懂这张表，后面所有操作你都能一眼明白「我现在这一步到底在干嘛」。

---

## 二、动手前的准备：检查基础环境（5 分钟）

### 第 1 步：确认电脑装了 Node.js 和 Git

打开你的终端：
- **Windows**：按 `Win + R`，输入 `powershell` 回车（或在 VS Code 里按 `` Ctrl + ` ``）。
- **macOS**：打开「终端（Terminal）」。

依次敲下面两条命令：

```bash
node -v
git --version
```

如果你看到类似下面的输出，说明环境没问题（Node.js 建议 **v20 及以上**）：

```text
v22.14.0
git version 2.44.0
```

- 如果提示「找不到命令 / 不是内部或外部命令」：去 Node.js 官网下载 **LTS 长期支持版**，去 Git 官网下载安装，一路默认下一步即可，装完**重新打开一次终端**再验证。

### 第 2 步：准备一个 API Key（以 DeepSeek 为例）

要让程序调用云端大模型，需要一串叫 **API Key** 的密钥（长得像 `sk-xxxxxxxx`）。

1. 注册并登录 DeepSeek 开放平台，在控制台的「API Keys」页面点「创建 API Key」，把刚生成的密钥复制保存好（它只显示一次）。
2. **千万不要把密钥直接写死在要上传的代码里**，正确做法是存到**环境变量**中：

**Windows（PowerShell）临时生效写法**：

```powershell
$env:DEEPSEEK_API_KEY="sk-把这里换成你自己的密钥"
```

**macOS / Linux 临时生效写法**：

```bash
export DEEPSEEK_API_KEY="sk-把这里换成你自己的密钥"
```

检查有没有设置成功（有输出且不为空就对了）：

```powershell
# Windows PowerShell
echo $env:DEEPSEEK_API_KEY
```

```bash
# macOS / Linux
echo $DEEPSEEK_API_KEY
```

---

## 三、实战一：用终端 AI 编程工具完成你的第一个真实任务

相比在网页里问完再手动复制粘贴代码，终端 Coding Agent（以 Codex CLI 为例）最大的好处是：**它能直接读你的文件夹、帮你创建文件、还能自己运行命令检查有没有报错**。

### 第 1 步：安装并验证 Codex CLI

```bash
npm install -g @openai/codex
codex --version
```

看到版本号输出就说明装好了。如果是直接用 OpenAI 账号，终端运行 `codex` 按提示登录即可；如果你想在配置文件里接入兼容 OpenAI 协议的模型服务（例如 DeepSeek），可以在用户目录下配置 `~/.codex/config.toml`：

```toml
# 文件路径：
# Windows: C:\Users\<你的用户名>\.codex\config.toml
# macOS/Linux: ~/.codex/config.toml

model_provider = "deepseek"
model = "deepseek-chat"

[model_providers.deepseek]
name = "DeepSeek"
base_url = "https://api.deepseek.com/v1"
env_key = "DEEPSEEK_API_KEY"
```

### 第 2 步：新建一个练习目录（先用 Git 兜底）

新手用 AI 改代码，**第一条铁律就是先建 Git 仓库**——这样哪怕 AI 改乱了，一行 `git checkout -- .` 就能瞬间还原，完全没有心理负担：

```bash
mkdir ai-first-demo
cd ai-first-demo
git init
```

### 第 3 步：学会「小白不踩坑」的提问方式

来看两组真实对比：

- **❌ 容易翻车的笼统问法**：
  > 帮我写个整理文件的工具。
- **✅ AI 一次就能做对的具体问法**：
  > 请在当前目录创建一个 `organize.mjs`（只使用 Node.js 内置模块，不装第三方依赖）：
  > 1. 接收一个目录路径参数，默认整理当前目录下的 `sample-files`；
  > 2. 按文件后缀把 `.jpg/.png` 归入 `images/`、`.md/.txt` 归入 `docs/`、其余归入 `others/`；
  > 3. 支持 `--dry-run` 参数：加上时只打印「准备怎么移动」，不真正移动文件；
  > 4. 再帮我生成 4 个测试文件放到 `sample-files/`，并用 `--dry-run` 跑一次验证结果。

把上面这段话直接发给终端里的 `codex`（或者用非交互命令一键执行）：

```bash
codex exec "在当前目录创建 organize.mjs（仅用 Node.js 内置模块），支持把 sample-files 里的图片归入 images/、文本归入 docs/，支持 --dry-run 预览，并生成测试文件运行一次 --dry-run 验证。"
```

### 第 4 步：怎么验收 AI 写完的代码（新手必做 3 件事）

AI 跑完后，别急着关终端，顺手做这三步检查：

```bash
# 1. 看它新建/修改了哪些文件
git status

# 2. 亲自跑一遍预览模式，确认输出符合预期
node organize.mjs --dry-run

# 3. 确认没问题，立刻做一次 Git 提交保存进度
git add .
git commit -m "feat: 新增按后缀整理文件脚本"
```

恭喜你，到这里你已经跑通了 AI 编程最核心的完整闭环：**提明确需求 → AI 动手写并自测 → 人工验收 → Git 存档**。

---

## 四、实战二：给项目配一份「说明书」和「技能卡片」

当你开始在真实项目里用 AI，会发现一个很烦的问题：每次新开对话，都要重复嘱咐一遍「我们用 Vue 3」「不要用 `any`」「改完记得跑打包」。

解决办法特别简单，只需要两个 Markdown 文件。

### 1. 在项目根目录新建 `AGENTS.md`（AI 的入职手册）

直接把下面这份模板复制到你的项目根目录，按自己项目微调即可：

```markdown
# 项目开发约定（AGENTS.md）

## 技术栈
- 前端框架：Vue 3（统一使用 `<script setup lang="ts">`）
- 构建工具：Vite
- 样式方案：优先复用 `src/styles/variables.css` 里的变量，不随意写死色值

## 编码规范
1. 所有接口请求统一写在 `src/api/` 目录下，不要在页面组件里直接写 `fetch`。
2. 列表页和表单弹窗必须处理「加载中 / 空数据 / 报错提示」三种状态。
3. 禁止使用 `any` 跳过 TypeScript 类型报错。
4. 只修改和当前需求相关的文件，不要顺手格式化无关代码。

## 验收标准
每次修改代码后，必须运行以下命令确认全部通过：
- `npm run typecheck`
- `npm run build`
```

有了这份 20 行的 `AGENTS.md`，之后每次打开终端 Agent，它都会先读这份约定再写代码，返工率会肉眼可见地下降。

### 2. 写你的第一个自定义 `SKILL.md`（高频任务一键复用）

如果有一件事你每周都要让 AI 干好几次（比如「提交代码前帮我检查有没有漏掉调试日志和硬编码密钥」），就把它写成一个 Skill。

在项目下建好目录和文件：

```text
.agents/
└── skills/
    └── pre-commit-check/
        └── SKILL.md
```

`SKILL.md` 的内容非常直观，就是一份结构化操作清单：

```markdown
---
name: pre-commit-check
description: 在准备提交代码前，检查当前 git 改动是否存在 console.log、硬编码密钥、类型错误或构建失败。
---

# 提交前代码自检流程

当用户说「帮我检查下改动能不能提交」或「跑一下 pre-commit-check」时，按以下步骤执行：

1. 运行 `git diff --staged`（若暂存区为空，则运行 `git diff`）查看本次所有改动。
2. 重点排查以下 4 类问题：
   - 是否残留未清理的 `console.log`、`debugger`；
   - 是否出现疑似 API Key、密码、私钥等敏感字符串；
   - 新增异步请求是否缺少 `try/catch` 或错误提示；
   - 是否有未使用的变量或 `any` 类型。
3. 运行项目构建命令（如 `npm run build`），确认 0 报错。
4. 输出一份简明结论：
   - **是否建议提交**：是 / 否
   - **问题清单**：逐条列出 `文件路径:行号` + 修改建议（无问题则写「未发现明显风险」）。
```

以后每次提交前，只需要说一句「用 `pre-commit-check` 检查一下我刚改的代码」，AI 就会严格按这 4 步帮你兜底。

---

## 五、实战三：在自己电脑免费跑起一个本地 DeepSeek 模型

如果你不想一开始就充 API 费用，或者想处理一些不方便上传云端的私人笔记/本地日志，可以在自己电脑跑一个**离线开源模型**。

### 第 1 步：先看你的电脑能跑多大尺寸的模型

不用纠结复杂参数，直接看自己电脑的内存（macOS 看统一内存，Windows 看显存 + 内存）：

| 你的电脑配置 | 推荐模型尺寸 | 实际体验 |
| :--- | :--- | :--- |
| 8GB 内存普通轻薄本 | `1.5b` | 速度很快，适合练手、简单翻译和短文本总结 |
| 16GB 内存 / 8GB 显存 | `7b` 或 `8b` | 性价比最高，日常问答、写脚本、学习原理足够用 |
| 32GB 内存 / 16GB+ 显存 | `14b` 或 `32b` | 逻辑推理和代码能力明显跃升，很接近轻量云端模型 |

### 第 2 步：安装 Ollama 并 3 条命令跑通

去 Ollama 官网下载对应系统安装包，装完后打开终端：

```bash
# 1. 验证安装成功
ollama --version

# 2. 拉取并直接对话运行 DeepSeek 推理模型（16G 内存推荐 7b，8G 内存可换 1.5b）
ollama run deepseek-r1:7b
```

首次运行会自动下载模型文件，完成后终端会出现 `>>>` 提示符，直接输入中文提问就能实时看到它的思考过程和回答。输入 `/bye` 退出对话。

### 第 3 步：用 35 行零依赖代码，同时对接「本地模型」和「云端 DeepSeek」

很多新手觉得「写代码调大模型」很神秘，其实本质上就是发一个普通的 `POST` 请求。

新建一个 `chat.mjs`（不需要 `npm install` 任何包，Node.js 20+ 原生自带 `fetch`）：

```js
// chat.mjs —— 同时兼容本地 Ollama 与云端 DeepSeek API

// 模式切换：设为 'local' 走本地免费模型，设为 'cloud' 走云端 DeepSeek API
const MODE = process.env.AI_MODE || 'local'

const config =
  MODE === 'cloud'
    ? {
        baseUrl: 'https://api.deepseek.com/v1',
        apiKey: process.env.DEEPSEEK_API_KEY || '',
        model: 'deepseek-chat'
      }
    : {
        // Ollama 启动后默认监听本机 11434 端口，且兼容 OpenAI 接口格式
        baseUrl: 'http://127.0.0.1:11434/v1',
        apiKey: 'ollama', // 本地不需要真实 Key，占位即可
        model: 'deepseek-r1:7b'
      }

async function ask(question) {
  if (MODE === 'cloud' && !config.apiKey) {
    throw new Error('请先设置环境变量 DEEPSEEK_API_KEY')
  }

  const res = await fetch(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.3, // 数值越低，回答越稳定严谨，写代码建议 0.1~0.3
      messages: [
        { role: 'system', content: '你是一名耐心的编程导师，请用通俗中文加简短代码示例回答问题。' },
        { role: 'user', content: question }
      ]
    })
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`请求失败 (${res.status}): ${errText}`)
  }

  const data = await res.json()
  return data.choices[0].message.content
}

const answer = await ask('用 5 行 JavaScript 演示防抖函数（debounce）怎么写，并说明用途。')
console.log(answer)
```

在终端运行试试看：

```bash
# 默认走本地 Ollama（完全免费，断网也能跑）
node chat.mjs

# 想切到云端 DeepSeek API（Windows PowerShell）
$env:AI_MODE="cloud"; node chat.mjs

# macOS / Linux 切到云端 DeepSeek API
AI_MODE=cloud node chat.mjs
```

看懂这 35 行代码，你就掌握了**所有 AI 应用最底层的调用方式**——网页聊天框、前端流式输出、后端智能客服，全都是从这个请求演变出来的。

---

## 六、实战四：什么时候需要用 MCP？（用大白话看懂）

新手经常问：「我已经会用 Codex 和 DeepSeek 了，还用不用学 MCP？」

**结论：前两周完全不用急着配，等你遇到下面这种「人肉复制粘贴很烦」的场景再用。**

比如你在开发一个后台项目，想让 AI 帮你写一条查询接口：
- **没有 MCP 时**：你得自己打开数据库客户端，把 5 张表的建表 SQL 复制出来粘贴给 AI；AI 写完之后，你再复制回代码里跑，报错了再把报错粘贴回去。
- **接上 MCP 后**：你只需要告诉 AI「查一下本地测试库的 `orders` 和 `users` 表结构，帮我写一个按月统计订单额的接口」，AI 会通过 MCP 自动去读只读表结构，字段名一个都不会猜错。

一份典型的 MCP 配置（以接入本地文件系统或只读 SQLite 为例）其实就是告诉工具「启动哪条命令来提供服务」：

```json
{
  "mcpServers": {
    "sqlite-readonly": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sqlite", "--db-path", "./data/app.db"]
    }
  }
}
```

新手使用 MCP 记住 **3 条安全底线** 就够了：
1. **能只读就绝不给写权限**（尤其不要把生产库直接连给 AI）。
2. **只装真用得上的 1~3 个**，装太多反而会让 AI 挑花眼、变慢变贵。
3. **涉及账号密码或 Token 的配置，只放在本机配置文件里，不要提交进 Git**。

---

## 七、小白最容易踩的 6 个坑（直接对照排查）

### 坑 1：终端报错 `xxx 不是内部或外部命令` / `command not found`
- **原因**：软件刚装完，当前终端窗口还没刷新环境变量，或者 Node 全局安装目录没加进系统 `PATH`。
- **解决**：先**彻底关掉终端重开一个**；如果还不行，运行 `npm prefix -g` 查看全局目录，确认该目录已加入系统 `PATH`。

### 坑 2：调 API 报 `401` / `402` / 超时怎么分清？
- **`401 Unauthorized`**：API Key 填错了，或者环境变量没生效（打印一下环境变量确认不是空的）。
- **`402 Insufficient Balance`**：账号余额不足或免费额度用完了。
- **`ECONNRESET` / 超时**：网络代理或 `baseUrl` 拼错了（注意很多接口末尾需要 `/v1`，少写或多写斜杠都会 404）。

### 坑 3：一口气让 AI「帮我从零写个完整电商系统」
- **后果**：文件一多，AI 自己前后对不上，改一个 Bug 带出三个新 Bug，最后彻底失控。
- **正确姿势**：把大目标拆成 **15 分钟能验收一个小成果** 的步骤——先搭页面骨架 → 再接静态假数据 → 再接真实接口 → 最后补样式与异常提示，每完成一步就 `git commit`。

### 坑 4：同一个对话聊了四五十轮，AI 越聊越笨
- **原因**：历史消息里堆满了早期报错、废代码和反复修改记录，占满上下文窗口后模型会「注意力涣散」。
- **正确姿势**：**一个独立小任务开一个新对话**；旧任务收尾后，把关键结论整理进项目 `README.md` 或 `AGENTS.md`，新开会话直接继续。

### 坑 5：不看 Diff 就直接放行，把原本能跑的功能改坏了
- **正确姿势**：哪怕看不懂每一行代码，也要养成两个习惯——改动前确保 `git status` 是干净的；改动后用 `git diff` 扫一眼改了哪些文件，并亲自运行一遍页面或构建命令。

### 坑 6：不小心把 API Key 提交到了公开仓库
- **正确姿势**：在项目根目录建 `.env` 存密钥，并立刻在 `.gitignore` 里加上 `.env`；如果真的不小心传到了公开仓库，**第一时间去平台控制台吊销旧 Key 并重新生成**（仅靠删提交记录不够安全）。

---

## 八、给新手的 4 周上手打卡计划（每天 30 分钟）

如果你想真正学会而不是「看懂了但没动手」，照着这张表一步步打卡即可：

- **第 1 周：跑通终端 AI 编程**
  - [ ] 配好 Node.js、Git 与 API Key 环境变量
  - [ ] 用终端 Coding Agent 完成 2 个小脚本（如文件整理、日志统计），每次都走完「提需求 → 验证 → `git commit`」
- **第 2 周：建立规范意识**
  - [ ] 给自己常用的一个练习项目写好 20 行 `AGENTS.md`
  - [ ] 亲手写 1 个 `SKILL.md`（比如提交前检查、自动生成注释或单元测试）
- **第 3 周：自己写代码调通模型**
  - [ ] 装好 Ollama 跑通一个本地模型（如 `deepseek-r1:7b` 或 `1.5b`）
  - [ ] 跑通本文的 `chat.mjs`，并尝试改成流式打印（`stream: true`）体验打字机效果
- **第 4 周：做一个真正能用起来的小作品**
  - [ ] 结合前端页面或命令行工具，做一个解决自己日常痛点的小工具（例如：Markdown 笔记问答、英文报错一键翻译排查、日报生成器）
  - [ ] 写一篇复盘记录踩坑过程，放进自己的博客和 GitHub 主页

---

## 写在最后

学 AI 编程最不需要做的事，就是焦虑自己每天漏掉了哪个新名词。**真正决定你进步速度的，不是收藏了多少教程，而是今天有没有亲手在终端里跑通第一条命令、改对第一个文件、跑起第一段调用代码。**

建议现在就打开终端，从「实战一」的新建 `ai-first-demo` 开始试一遍——只要跑通一次，后面所有的 AI 工具在你眼里都会变得特别清晰。
