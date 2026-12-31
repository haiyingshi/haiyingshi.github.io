---
title: AI 应用前端实战：从 SSE 流式渲染到 Tool Calling 状态机的工程拆解
date: 2026-12-31 12:44:00
tags:
  - AI
  - AI Agent
  - 前端工程化
  - SSE
description: 拆解构建 AI 对话工作台时最核心的工程问题：健壮的 SSE 分包解析、Tool Calling 多阶段事件建模、打断控制与高帧率流式渲染避坑。
---

# AI 应用前端实战：从 SSE 流式渲染到 Tool Calling 状态机的工程拆解

在做一个真正可用的 AI 工作台或 Agent 前端时，最容易低估的往往不是接大模型 API，而是**把流式输出和工具调用过程渲染得稳定、可控、不卡顿**。

如果只用最简单的 `content += chunk`，很快就会撞上四个典型问题：
1. 网络分包把一条 JSON 截成两半，直接触发 `JSON.parse` 报错；
2. Agent 开始调用工具（Tool Calling）时，界面无法区分「思考中 / 查工具中 / 最终回复」；
3. 高频 token 推送引发每秒上百次 Markdown 重解析，页面掉帧；
4. 用户往上翻历史消息时，新 token 一到就把滚动条强行拽回底部。

下面按工程落地顺序，拆解一套可直接复用的前端实现骨架。

## 1. 为什么用 `fetch` + `ReadableStream` 而不是原生 `EventSource`

浏览器原生的 `EventSource` 只支持 `GET` 请求，且不支持自定义 `Authorization` 请求头，几乎无法直接对接常见的 `POST /chat/completions` 接口。

更稳妥的做法是用 `fetch` 配合 `ReadableStream` 手动解析 SSE，并原生支持 `AbortController` 随时中断生成：

```ts
export interface StreamEvent {
  event: string
  data: string
}

export async function consumeSSE(
  url: string,
  payload: unknown,
  onEvent: (evt: StreamEvent) => void,
  signal?: AbortSignal
) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream'
    },
    body: JSON.stringify(payload),
    signal
  })

  if (!res.ok || !res.body) {
    throw new Error(`Stream request failed: HTTP ${res.status}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8')
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    // stream: true 避免多字节 UTF-8 中文字符在边界被截断成乱码
    buffer += decoder.decode(value, { stream: true })

    // SSE 规范以双换行分隔单条消息，保留末尾不完整片段等待下个 chunk
    const blocks = buffer.split(/\r?\n\r?\n/)
    buffer = blocks.pop() ?? ''

    for (const block of blocks) {
      let eventName = 'message'
      const dataLines: string[] = []

      for (const line of block.split(/\r?\n/)) {
        if (line.startsWith('event:')) {
          eventName = line.slice(6).trim()
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trimStart())
        }
      }

      if (dataLines.length > 0) {
        onEvent({ event: eventName, data: dataLines.join('\n') })
      }
    }
  }
}
```

这里的两个细节非常关键：
- `decoder.decode(value, { stream: true })`：防止中文等多字节字符被网络分包劈成乱码。
- `buffer = blocks.pop() ?? ''`：永远把最后一段尚未遇到 `\n\n` 的残片留在缓冲里，彻底解决半包解析崩溃。

## 2. 把 Agent 回复建模为「Block 列表」而非单一字符串

当后端接入了 MCP 工具或 Function Calling 后，一条助手回复里往往穿插着：思考摘要 → 调用工具 A → 工具 A 返回结果 → 调用工具 B → 最终 Markdown 正文。

不要把这些状态硬拼进一个字符串，推荐建模成有序的 `blocks` 数组：

```ts
export type MessageBlock =
  | { id: string; type: 'reasoning'; text: string; collapsed: boolean }
  | {
      id: string
      type: 'tool_call'
      name: string
      args: string
      status: 'running' | 'done' | 'error'
      output?: string
    }
  | { id: string; type: 'text'; markdown: string }

export interface AssistantMessage {
  id: string
  status: 'streaming' | 'completed' | 'aborted' | 'error'
  blocks: MessageBlock[]
}
```

后端流式推送结构化事件（如 `tool_start`、`tool_end`、`text_delta`）时，前端状态机只需要做三件事：
- 收到 `tool_start`：向 `blocks` 追加一个 `status: 'running'` 的卡片；
- 收到 `tool_end`：按 `callId` 将对应卡片更新为 `done` / `error` 并写入结果摘要；
- 收到 `text_delta`：若最后一个 block 是 `text` 则追加文本，否则新建一个 `text` block。

这样一来，无论是折叠工具执行过程、展示耗时、还是中途点击「停止生成」，UI 都能自然还原出完整现场。

## 3. 流式渲染的两个高频性能与体验坑

### 坑 1：每个 token 都触发全量重渲染导致掉帧
模型推理快的时候，一秒可能推过来 80~120 个 chunk。如果每个 chunk 都直接触发响应式状态写入 + Markdown 解析，长回复后半段 CPU 很容易拉满。

**解法**：用 `requestAnimationFrame` 把高频增量合并到每帧一次刷新：

```ts
export function createChunkFlusher(onFlush: (chunk: string) => void) {
  let pending = ''
  let rafId: number | null = null

  return {
    push(delta: string) {
      pending += delta
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        const text = pending
        pending = ''
        rafId = null
        if (text) onFlush(text)
      })
    },
    flushNow() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      if (pending) {
        const text = pending
        pending = ''
        onFlush(text)
      }
    }
  }
}
```

### 坑 2：流式输出时抢夺用户滚动条
很多对话页面每次新内容到来都无脑执行 `el.scrollTop = el.scrollHeight`，结果用户想往上翻看前文时根本滑不动。

**解法**：维护一个 `isPinnedToBottom` 状态——只有在「用户原本就在底部 40px 以内」时才自动跟随滚动；一旦用户主动上滑，立刻暂停自动吸底，并在右下角显示一个「回到底部」悬浮按钮。

## 4. 上线前自检清单

- **中断按钮是否真的断开了连接**：点击停止时调用 `abortController.abort()`，并把 `AbortError` 与真实网络错误区分开，状态标记为 `aborted` 而不是红框报错。
- **未闭合代码块是否破坏布局**：流式输出到一半时经常出现奇数个 ```` ``` ````，在渲染层或样式上确保代码块溢出可横向滚动，避免撑破整个对话容器。
- **长列表内存控制**：超过数十轮的会话，配合虚拟列表或 `shallowRef` 管理历史消息，避免旧消息反复参与响应式追踪。

## 小结

一个体验扎实的 AI 前端，核心在于三层解耦：
1. **传输层**：基于 `fetch` + `ReadableStream` 的抗分包 SSE 解析与可中断控制；
2. **状态层**：把思考、工具调用、正文拆成结构化 `blocks` 状态机；
3. **视图层**：用 `rAF` 合帧节流 + 智能吸底滚动守住流畅度与操控感。

把这三层打牢后，不管是接单模型问答，还是后续扩展多 Agent 协作与 Generative UI，前端架构都能从容承接。
