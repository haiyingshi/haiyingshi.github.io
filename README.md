# Haiyingshi's Blog

基于 **VitePress** 的个人技术博客，内置：
- 自动文章归档与标签筛选（往 `docs/posts/` 放 `.md` 自动生效）
- 构建时自动生成 `rss.xml` 与 `sitemap.xml`
- 双通道自动部署：**GitHub Pages**（默认开启）+ **腾讯云轻量服务器**（配置 Secrets 后自动启用）

## 本地开发

```bash
npm install
npm run docs:dev
```

## 新增文章

在 `docs/posts/` 下新建 `YYYY-MM-DD-your-title.md`：

```markdown
---
title: 文章标题
date: 2026-12-31
tags:
  - 前端
  - 工程化
description: 简短摘要
---

正文内容...
```

推送到 `main` 分支即自动发布。

## 开启腾讯云同步部署

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中添加：

- **Secrets**：
  - `TENCENT_HOST`：服务器公网 IP
  - `TENCENT_USER`：SSH 用户名（建议使用专门的 `deploy` 用户或 `ubuntu`/`lighthouse`）
  - `TENCENT_SSH_KEY`：对应的 SSH 私钥
  - `TENCENT_PORT`（可选，默认 `22`）
- **Variables**（可选）：
  - `TENCENT_TARGET_DIR`（默认 `/srv/blog/dist`）
  - `TENCENT_SITE_URL`（绑定已备案域名后填写，如 `https://blog.yourdomain.com`）
