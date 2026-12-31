---
title: Vue 3 响应式性能优化清单：从 shallowRef 到 computed 缓存的实战边界
date: 2026-12-31 11:28:00
tags:
  - Vue 3
  - 前端工程化
  - 性能优化
description: 梳理 Vue 3 项目中最容易触发无效重渲染的响应式陷阱，给出 shallowRef、markRaw、computed 与 v-memo 的落地判断标准。
---

# Vue 3 响应式性能优化清单：从 shallowRef 到 computed 缓存的实战边界

在 Vue 3 项目中，Proxy 带来了极佳的开发体验，但在大表格、图表实例、高频推送流或复杂工作台页面里，「一切皆 `ref` / `reactive`」往往会悄悄拖慢帧率。多数卡顿并不是 Vue 本身慢，而是**响应式代理范围过大**或**依赖收集粒度过粗**。

本文结合日常中后台与工作台开发场景，总结一套可直接落地的响应式优化检查清单。

## 1. 大列表与只读数据：优先用 `shallowRef`

默认 `ref()` 会递归把对象内部每一层都包装成 `Proxy`。如果接口一次返回 5,000 条日志或监控记录，且单条字段不需要被双向绑定修改，深层代理会白白消耗初始化时间与内存。

```ts
import { shallowRef, triggerRef } from 'vue'

interface LogRow {
  id: string
  level: 'info' | 'warn' | 'error'
  message: string
  timestamp: number
}

// 仅追踪 .value 的整体替换，不递归代理数组内部对象
const logs = shallowRef<LogRow[]>([])

async function fetchLogs() {
  const res = await fetch('/api/logs').then((r) => r.json())
  // 整体赋值即可触发更新
  logs.value = res.items
}

// 若偶尔需要原地修改后再刷新视图，可显式触发
function appendBatch(batch: LogRow[]) {
  logs.value.push(...batch)
  triggerRef(logs)
}
```

**判断边界**：数据来源是「接口拉取 + 整包替换 + 只读渲染」时，默认用 `shallowRef`。

## 2. 第三方类实例：一定用 `markRaw` 跳过代理

把 ECharts 实例、Monaco Editor、WebSocket 客户端或地图 SDK 对象放进 `reactive` 状态里，是 Vue 3 最常见的隐蔽坑之一：不仅带来无意义的 Proxy 开销，还会因为代理破坏类的私有字段（`#private`）或 `this` 指向导致运行时报错。

```ts
import { markRaw, shallowRef } from 'vue'
import * as echarts from 'echarts'

const chartInstance = shallowRef<echarts.ECharts | null>(null)

function initChart(el: HTMLElement) {
  // markRaw 标记该实例永远不被转化为响应式 Proxy
  chartInstance.value = markRaw(echarts.init(el))
}
```

## 3. 用好 `computed` 稳定性，别在模板里做重复计算

很多人习惯在模板中直接写过滤或排序表达式，导致组件内任意无关状态变化时都会重新遍历数组。放到 `computed` 中后，Vue 会基于依赖缓存结果。

更进一步，Vue 3.4+ 的 `computed` 已支持**值稳定性优化**：如果派生结果是原始值（如 `boolean`、`number`、`string`）且新旧值相等，下游依赖它的副作用和子组件不会再被无效触发。

```ts
import { computed, ref } from 'vue'

const scrollTop = ref(0)

// 只有跨越 200px 临界点时才改变布尔值，避免每次 scroll 都触发子组件更新
const isScrolled = computed(() => scrollTop.value > 200)
```

## 4. 高频交互长列表：配合 `v-memo` 锁住子树

当一个 1,000 行的列表里存在「选中态切换」时，修改 `selectedId` 通常会导致所有行重新执行 diff。用 `v-memo` 显式声明每行只关心「自身数据」和「自己是否被选中」，可以把单次点击的更新开销从 `O(N)` 降到 `O(1)`：

```vue
<template>
  <div
    v-for="item in list"
    :key="item.id"
    v-memo="[item.id === selectedId, item.updatedAt]"
    class="row"
    @click="selectedId = item.id"
  >
    <span>{{ item.name }}</span>
  </div>
</template>
```

> 注意：`v-memo` 依赖数组里的字段一定要完整覆盖模板内会变化的动态值，否则容易出现视图不刷新的排查盲区。

## 5. 常见避坑检查表

- **不要过早优化**：普通几十行表单、常规业务弹窗直接用 `ref` 最清晰，可读性优先。
- **慎用 `watch(..., { deep: true })`**：监听大对象时，优先用 getter 函数精确监听具体字段，如 `watch(() => state.filter.keyword, ...)`。
- **用 DevTools 验证而非盲猜**：在 Vue DevTools 的 Timeline 或组件 `onRenderTriggered` 钩子里看清楚究竟是哪个依赖触发了重渲染，再下手裁剪响应式范围。

```ts
import { onRenderTriggered } from 'vue'

if (import.meta.env.DEV) {
  onRenderTriggered((event) => {
    console.debug('[render-triggered]', event.key, event.type, event.target)
  })
}
```

## 小结

Vue 3 响应式优化的核心不是背 API，而是**按数据生命周期分层**：
- 表单/细粒度可变状态 → `ref` / `reactive`
- 大体量只读/整包替换数据 → `shallowRef`
- 第三方复杂类实例 → `markRaw` + `shallowRef`
- 高频派生的阈值状态 → 返回原始值的 `computed`
- 大列表局部高亮/选中 → `v-memo`

先定位触发源，再收窄代理与更新边界，往往几行改动就能让复杂页面的帧率明显稳下来。
