---
title: 用 VitePress + GitHub Actions + 腾讯云搭建个人技术体系
date: 2026-12-31 10:20:00
tags:
  - 博客
  - GitHub Actions
  - 腾讯云
description: 一套兼顾零门槛上线与国内高速访问的个人博客和 GitHub 自动化维护方案。
---

# 用 VitePress + GitHub Actions + 腾讯云搭建个人技术体系

维护个人技术博客最容易半途而废的原因往往不是没东西写，而是**发布链路太繁琐**。这篇文章记录我目前的极简闭环方案：本地写 Markdown，`git push` 后自动发布并同步到 GitHub 个人主页。

## 整体架构

```text
本地 Markdown 写作 / Hermes Agent 生成草稿
        │
        ▼ git push (main)
GitHub 仓库 (haiyingshi/haiyingshi.github.io)
        │
        ├──▶ GitHub Actions (deploy-pages)   ──▶ GitHub Pages (零备案立即可访问)
        ├──▶ GitHub Actions (deploy-tencent) ──▶ 腾讯云轻量服务器 (Caddy + HTTPS)
        └──▶ 自动生成 rss.xml                 ──▶ 同步更新 GitHub 主页最新文章列表
```

## 为什么选 VitePress

1. **与 Vue 3 / JS 技术栈天然契合**：需要自定义交互组件（比如本文档站点的标签筛选列表）时直接写 `<script setup>` 即可。
2. **构建极快、零维护负担**：纯静态产物，既能直接托管在 GitHub Pages，也能丢给腾讯云上的 Caddy 静态托管。
3. **自带开箱即用的体验**：内置本地全文搜索、暗黑模式、代码高亮、Sitemap，外加 `buildEnd` 钩子自动生成 `rss.xml`。

## 日常写作只需要 3 步

1. 在 `docs/posts/` 目录下新建 `YYYY-MM-DD-slug.md`，写上 frontmatter：

```markdown
---
title: 文章标题
date: 2026-12-31 10:20:00
tags: [前端, 工程化]
description: 一句话摘要
---
```

2. 本地预览确认效果：

```bash
npm run docs:dev
```

3. 提交并推送到 `main` 分支：

```bash
git add .
git commit -m "post: add new article"
git push
```

推送完成后，GitHub Actions 会自动重新构建、发布线上页面并更新 `rss.xml`；等域名备案完成后，只需要在仓库 Secrets 里填好腾讯云 SSH 凭证，同一份推送就会自动同步到国内服务器。
