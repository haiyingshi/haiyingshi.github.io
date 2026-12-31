<div align="center">
  <img src="./docs/public/logo.svg" alt="Haiyingshi Blog Logo" width="68" height="68" />
  <h1>Haiyingshi's Blog</h1>
  <p>基于 <strong>VitePress</strong> 打造的个人技术博客 · 前端工程 · AI Agent 实践 · 轻量基础设施运维</p>

  <p>
    <a href="https://haiyingshi.github.io/"><img src="https://img.shields.io/badge/Live-haiyingshi.github.io-2563EB?style=for-the-badge&logo=vitepress&logoColor=white" alt="Live Site" /></a>
    <a href="https://haiyingshi.github.io/posts/"><img src="https://img.shields.io/badge/Posts-文章归档-0EA5E9?style=for-the-badge" alt="Posts" /></a>
    <a href="https://haiyingshi.github.io/rss.xml"><img src="https://img.shields.io/badge/RSS-Feed-F97316?style=for-the-badge&logo=rss&logoColor=white" alt="RSS" /></a>
    <a href="https://github.com/haiyingshi/haiyingshi.github.io/actions/workflows/deploy-pages.yml"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-10B981?style=for-the-badge&logo=githubactions&logoColor=white" alt="Deploy" /></a>
  </p>
</div>

---

## ✨ 特性一览

| 模块 | 说明 |
| :--- | :--- |
| **定制主题体验** | 自研深浅双模式视觉体系、玻璃态顶栏、阅读进度条、文章元信息头部（字数与阅读时长）与自定义 Bento 布局 |
| **智能归档检索** | `docs/posts/` 放入 Markdown 即自动生成文章卡片、关键词过滤、标签计数筛选与精确到秒的时间倒序置顶 |
| **SEO 与订阅** | 构建时自动生成 `rss.xml` 全文订阅源与 `sitemap.xml`，并与 `haiyingshi/haiyingshi` 主页自动同步 |
| **双通道 CI/CD** | 默认自动部署到 **GitHub Pages**，配置 Secrets 后可同时 rsync 同步至 **腾讯云轻量服务器** |

## 🚀 本地开发

```bash
npm install
npm run docs:dev      # 启动本地开发预览
npm run docs:build    # 生产构建并生成 rss.xml / sitemap.xml
npm run docs:preview  # 本地预览生产构建结果
```

## ✍️ 新增文章规范

在 `docs/posts/` 下新建 `YYYY-MM-DD-your-slug.md`：

```markdown
---
title: 文章标题
date: 2026-12-31 12:00:00
tags:
  - AI
  - 前端工程化
description: 简短摘要，将展示在首页精选、归档卡片与 RSS 中
---

正文内容...
```

> 建议同时将该文章链接添加到 `docs/.vitepress/config.mts` 的 `themeConfig.sidebar['/posts/'][0].items` 顶部，随后推送到 `main` 分支即可自动上线。

## ☁️ 开启腾讯云双通道部署（可选）

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中配置：

| 类型 | 名称 | 说明 |
| :--- | :--- | :--- |
| Secret | `TENCENT_HOST` | 腾讯云服务器公网 IP |
| Secret | `TENCENT_USER` | SSH 用户名（建议专用部署账号） |
| Secret | `TENCENT_SSH_KEY` | 对应 SSH 私钥 |
| Secret | `TENCENT_PORT` | 可选，默认 `22` |
| Variable | `TENCENT_TARGET_DIR` | 可选，默认 `/srv/blog/dist` |
| Variable | `TENCENT_SITE_URL` | 已备案域名，如 `https://blog.yourdomain.com` |
