import path from 'node:path'
import { writeFileSync } from 'node:fs'
import { Feed } from 'feed'
import { createContentLoader, defineConfig, type SiteConfig } from 'vitepress'

const SITE_URL = process.env.SITE_URL || 'https://haiyingshi.github.io'
const SITE_TITLE = "Haiyingshi's Blog"
const SITE_DESCRIPTION = '前端工程、AI 工具实践与个人基础设施运维笔记'

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: SITE_TITLE, href: `${SITE_URL}/rss.xml` }],
    ['meta', { name: 'theme-color', content: '#2563eb' }]
  ],

  sitemap: {
    hostname: SITE_URL
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Haiyingshi',
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
      { text: '项目', link: '/projects/' },
      { text: '关于', link: '/about/' }
    ],

    sidebar: {
      '/posts/': [
        {
          text: '文章目录',
          items: [
            { text: '全部文章', link: '/posts/' },
            { text: 'Cherry Studio 多模型与 MCP 工作台实战', link: '/posts/2026-12-31-cherry-studio-workstation-guide' },
            { text: 'PromptCraft：手写提示词优化与 A/B 评测台', link: '/posts/2026-12-31-prompt-optimizer-engineering-guide' },
            { text: '沉浸式翻译：自定义模型与双语工作流', link: '/posts/2026-12-31-immersive-translate-engineering-guide' },
            { text: 'Orca 多 Agent 并发编排实战', link: '/posts/2026-12-31-orca-multi-agent-engineering-practice' },
            { text: 'AI 编程环境搭建与工作流实战', link: '/posts/2026-12-31-ai-coding-agent-dev-workflow-practice' },
            { text: 'AI 驱动前端研发提效闭环', link: '/posts/2026-12-31-ai-frontend-efficiency' },
            { text: 'AI 前端实战：SSE 流式与 Tool Calling', link: '/posts/2026-12-31-ai-streaming-tool-calling-ui' },
            { text: 'Vue 3 响应式性能优化实战清单', link: '/posts/2026-12-31-vue3-reactivity-performance' },
            { text: '4核4G 云服务器部署 Hermes 运维中枢', link: '/posts/2026-12-31-hermes-agent-ops' },
            { text: 'VitePress 个人技术体系搭建复盘', link: '/posts/2026-12-31-blog-architecture' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/haiyingshi' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题切换',

    footer: {
      message: '基于 VitePress 构建 · 支持 <a href="/rss.xml">RSS 订阅</a>',
      copyright: 'Copyright © 2026-present Haiyingshi'
    }
  },

  async buildEnd(config: SiteConfig) {
    const feed = new Feed({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      id: SITE_URL,
      link: SITE_URL,
      language: 'zh-CN',
      copyright: 'Copyright © 2026-present Haiyingshi'
    })

    const posts = await createContentLoader('posts/*.md', {
      excerpt: true,
      render: true
    }).load()

    const parsePostTime = (raw: unknown): number => {
      if (!raw) return 0
      if (raw instanceof Date) return raw.getTime()
      const text = String(raw).trim()
      const normalized = /^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(text)
        ? `${text.replace(/\s+/, 'T')}+08:00`
        : text
      const ts = Date.parse(normalized)
      return Number.isNaN(ts) ? 0 : ts
    }

    const filtered = posts
      .filter((post) => post.url !== '/posts/' && post.frontmatter?.draft !== true)
      .sort((a, b) => {
        const diff = parsePostTime(b.frontmatter?.date) - parsePostTime(a.frontmatter?.date)
        return diff !== 0 ? diff : b.url.localeCompare(a.url)
      })

    for (const { url, frontmatter, excerpt, html } of filtered) {
      const ts = parsePostTime(frontmatter.date)
      feed.addItem({
        title: frontmatter.title || '未命名文章',
        id: `${SITE_URL}${url}`,
        link: `${SITE_URL}${url}`,
        description: frontmatter.description || excerpt || '',
        content: html,
        author: [{ name: 'Haiyingshi', link: 'https://github.com/haiyingshi' }],
        date: new Date(ts || Date.now())
      })
    }

    writeFileSync(path.join(config.outDir, 'rss.xml'), feed.rss2(), 'utf-8')
  }
})
