<script setup lang="ts">
interface ProjectCard {
  name: string
  category: 'live' | 'lab'
  accent: 'blue' | 'cyan' | 'emerald' | 'indigo' | 'violet' | 'amber'
  icon: 'blog' | 'profile' | 'cloud' | 'shield' | 'sparkles' | 'pulse'
  status: string
  statusType: 'live' | 'building' | 'ops'
  summary: string
  highlights: string[]
  stack: string[]
  primaryLink?: { text: string; href: string; external?: boolean }
  secondaryLink?: { text: string; href: string; external?: boolean }
}

const projects: ProjectCard[] = [
  {
    name: 'haiyingshi.github.io',
    category: 'live',
    accent: 'blue',
    icon: 'blog',
    status: '已上线 · 开源',
    statusType: 'live',
    summary: '基于 VitePress 打造的个人技术博客体系，集成文章时间排序、全文搜索、自动 RSS/Sitemap 与双通道 CI/CD 部署。',
    highlights: [
      '深浅双模式定制主题、阅读进度条与 Bento 卡片布局',
      'GitHub Pages 与腾讯云轻量服务器双通道自动发布流水线'
    ],
    stack: ['VitePress', 'Vue 3', 'TypeScript', 'GitHub Actions'],
    primaryLink: { text: '仓库源码', href: 'https://github.com/haiyingshi/haiyingshi.github.io', external: true },
    secondaryLink: { text: '架构复盘', href: '/posts/2026-12-31-blog-architecture' }
  },
  {
    name: 'prompt-craft',
    category: 'live',
    accent: 'violet',
    icon: 'sparkles',
    status: '已上线 · 开源',
    statusType: 'live',
    summary: '基于 Vue 3 + TypeScript 自研的纯前端提示词优化与 A/B 并发评测工作台，零后端依赖，兼容任意 OpenAI 协议模型服务。',
    highlights: [
      '零依赖 SSE 流式分包解析、LCS 行级 Diff 对比与 {{var}} 动态模板',
      '同模型并发 A/B 对照验证、多轮迭代微调与 GitHub Pages 自动部署'
    ],
    stack: ['Vue 3', 'TypeScript', 'Vite', 'SSE', 'Vitest'],
    primaryLink: { text: '在线体验', href: 'https://haiyingshi.github.io/prompt-craft/', external: true },
    secondaryLink: { text: '仓库源码', href: 'https://github.com/haiyingshi/prompt-craft', external: true }
  },
  {
    name: 'haiyingshi (Profile Hub)',
    category: 'live',
    accent: 'cyan',
    icon: 'profile',
    status: '自动运行中',
    statusType: 'live',
    summary: 'GitHub 个人主页门面仓库，支持深浅色自托管 SVG 视觉横幅，并通过 RSS 自动同步最新博客文章。',
    highlights: [
      '零第三方图床依赖，深浅模式自适应品牌视觉',
      '博客发布后自动触发 workflow 实时更新主页文章表'
    ],
    stack: ['Node.js', 'RSS Sync', 'GitHub Actions', 'SVG'],
    primaryLink: { text: '查看主页', href: 'https://github.com/haiyingshi', external: true },
    secondaryLink: { text: '仓库源码', href: 'https://github.com/haiyingshi/haiyingshi', external: true }
  },
  {
    name: 'tencent-ops & Hermes Agent',
    category: 'live',
    accent: 'emerald',
    icon: 'cloud',
    status: '运维体系',
    statusType: 'ops',
    summary: '面向 4核4G 腾讯云轻量服务器的容器化运维与 AI 自动化方案，整合 Caddy、Uptime Kuma、Umami、Artalk 与 Hermes Agent。',
    highlights: [
      'Docker Compose 模块化按需启用，低内存占用',
      '内置笔记一键转 VitePress 草稿与容器清理脚本'
    ],
    stack: ['Docker Compose', 'Caddy', 'Hermes Agent', 'Shell'],
    primaryLink: { text: '运维实战文章', href: '/posts/2026-12-31-hermes-agent-ops' }
  },
  {
    name: 'frontguard',
    category: 'lab',
    accent: 'indigo',
    icon: 'shield',
    status: '持续迭代中',
    statusType: 'building',
    summary: '前端防护与页面稳定性实验项目，探索运行时异常捕获、防篡改策略与安全可观测性方案。',
    highlights: [
      '面向真实前端生产环境的轻量防护与异常隔离实践',
      '规划抽离核心可复用模块，补齐文档与在线 Demo 后逐步开源'
    ],
    stack: ['JavaScript', 'HTML/DOM', 'Frontend Security']
  },
  {
    name: 'meiji-ai-workbench',
    category: 'lab',
    accent: 'violet',
    icon: 'sparkles',
    status: '持续迭代中',
    statusType: 'building',
    summary: '个人与团队场景的 AI 工作台集成实验，聚焦流式交互渲染、Tool Calling 状态机与前端提效工作流。',
    highlights: [
      '验证 SSE 分包解析、流式渲染帧率控制与多工具调用展示',
      '沉淀前端 AI 协同规范与可复用工作流模板'
    ],
    stack: ['JavaScript', 'AI Agent', 'SSE', 'Workflow'],
    primaryLink: { text: '相关实战文章', href: '/posts/2026-12-31-ai-streaming-tool-calling-ui' }
  },
  {
    name: 'user-monitor',
    category: 'lab',
    accent: 'amber',
    icon: 'pulse',
    status: '持续迭代中',
    statusType: 'building',
    summary: '前端用户行为轨迹与状态监控实验项目，探索低侵入采集、会话回放排障与性能指标观测。',
    highlights: [
      '关注端到端问题复现效率与上报可靠性设计',
      '计划配套腾讯云 Docker 在线演示环境与架构拆解'
    ],
    stack: ['JavaScript', 'Observability', 'Session Replay']
  }
]

const liveProjects = projects.filter((p) => p.category === 'live')
const labProjects = projects.filter((p) => p.category === 'lab')
</script>

<template>
  <div class="hai-page-shell">
    <div class="projects-page hai-section">
      <header class="page-hero">
        <h1 class="page-title">项目展示</h1>
        <p class="page-subtitle">
          整理目前在维护的个人站点与工具项目，以及仍在打磨中的前端和 AI 方向实验。
        </p>
      </header>

      <section class="group-block">
        <div class="group-header">
          <h2 class="group-title">运行中的基础设施与开源体系</h2>
          <span class="group-count">{{ liveProjects.length }} 个项目</span>
        </div>

        <div class="project-grid">
          <article v-for="item in liveProjects" :key="item.name" class="project-card">
            <div class="card-top">
              <div class="proj-icon" :class="item.accent">
                <svg v-if="item.icon === 'blog'" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <svg v-else-if="item.icon === 'profile'" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="9" cy="10" r="2" />
                  <path d="M15 9h3M15 13h3M7 16c1.2-1.5 3.8-1.5 5 0" />
                </svg>
                <svg v-else-if="item.icon === 'sparkles'" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                </svg>
                <svg v-else viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                </svg>
              </div>
              <span class="status-pill" :class="item.statusType">
                <span class="status-dot" />
                {{ item.status }}
              </span>
            </div>

            <h3 class="project-name">{{ item.name }}</h3>
            <p class="project-summary">{{ item.summary }}</p>

            <ul class="highlight-list">
              <li v-for="hl in item.highlights" :key="hl">{{ hl }}</li>
            </ul>

            <div class="stack-row">
              <span v-for="tech in item.stack" :key="tech" class="stack-pill">{{ tech }}</span>
            </div>

            <div v-if="item.primaryLink || item.secondaryLink" class="card-actions">
              <a
                v-if="item.primaryLink"
                :href="item.primaryLink.href"
                :target="item.primaryLink.external ? '_blank' : undefined"
                :rel="item.primaryLink.external ? 'noreferrer' : undefined"
                class="action-btn primary"
              >
                {{ item.primaryLink.text }} {{ item.primaryLink.external ? '↗' : '→' }}
              </a>
              <a
                v-if="item.secondaryLink"
                :href="item.secondaryLink.href"
                :target="item.secondaryLink.external ? '_blank' : undefined"
                :rel="item.secondaryLink.external ? 'noreferrer' : undefined"
                class="action-btn"
              >
                {{ item.secondaryLink.text }}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section class="group-block">
        <div class="group-header">
          <h2 class="group-title">打磨与探索中的实验项目</h2>
          <span class="group-count">{{ labProjects.length }} 个项目</span>
        </div>

        <div class="project-grid">
          <article v-for="item in labProjects" :key="item.name" class="project-card">
            <div class="card-top">
              <div class="proj-icon" :class="item.accent">
                <svg v-if="item.icon === 'shield'" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <svg v-else-if="item.icon === 'sparkles'" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                </svg>
                <svg v-else viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <span class="status-pill" :class="item.statusType">
                <span class="status-dot" />
                {{ item.status }}
              </span>
            </div>

            <h3 class="project-name">{{ item.name }}</h3>
            <p class="project-summary">{{ item.summary }}</p>

            <ul class="highlight-list">
              <li v-for="hl in item.highlights" :key="hl">{{ hl }}</li>
            </ul>

            <div class="stack-row">
              <span v-for="tech in item.stack" :key="tech" class="stack-pill">{{ tech }}</span>
            </div>

            <div v-if="item.primaryLink" class="card-actions">
              <a :href="item.primaryLink.href" class="action-btn">
                {{ item.primaryLink.text }} →
              </a>
            </div>
          </article>
        </div>
      </section>

      <div class="cta-strip">
        <div>
          <div class="cta-title">想看更多代码与动态？</div>
          <p class="cta-desc">访问 GitHub 主页查看最新同步动态，或阅读每项实践背后的详细技术复盘。</p>
        </div>
        <div class="cta-btns">
          <a href="https://github.com/haiyingshi" target="_blank" rel="noreferrer" class="action-btn primary">
            前往 GitHub 主页 ↗
          </a>
          <a href="/posts/" class="action-btn">阅读技术文章</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-hero {
  margin-bottom: 2.5rem;
}

.page-title {
  margin: 0 0 0.6rem;
  font-size: clamp(2rem, 3.4vw, 2.65rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--vp-c-text-1);
  line-height: 1.18;
}

.page-subtitle {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.72;
  color: var(--vp-c-text-2);
  max-width: 720px;
}

.group-block {
  margin-bottom: 3.25rem;
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.35rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.group-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 750;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.group-count {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.22rem 0.68rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.project-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .project-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.project-card {
  display: flex;
  flex-direction: column;
  padding: 1.6rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.05rem;
}

.proj-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
}

.proj-icon.blue { background: rgba(37, 99, 235, 0.11); color: #2563eb; }
.dark .proj-icon.blue { background: rgba(59, 130, 246, 0.18); color: #60a5fa; }
.proj-icon.cyan { background: rgba(6, 182, 212, 0.12); color: #0891b2; }
.dark .proj-icon.cyan { background: rgba(34, 211, 238, 0.16); color: #22d3ee; }
.proj-icon.emerald { background: rgba(16, 185, 129, 0.12); color: #059669; }
.dark .proj-icon.emerald { background: rgba(52, 211, 153, 0.16); color: #34d399; }
.proj-icon.indigo { background: rgba(99, 102, 241, 0.12); color: #4f46e5; }
.dark .proj-icon.indigo { background: rgba(129, 140, 248, 0.18); color: #a5b4fc; }
.proj-icon.violet { background: rgba(139, 92, 246, 0.12); color: #7c3aed; }
.dark .proj-icon.violet { background: rgba(167, 139, 250, 0.18); color: #c4b5fd; }
.proj-icon.amber { background: rgba(245, 158, 11, 0.12); color: #d97706; }
.dark .proj-icon.amber { background: rgba(251, 191, 36, 0.16); color: #fbbf24; }

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.status-pill.live { background: rgba(16, 185, 129, 0.12); color: #059669; }
.dark .status-pill.live { color: #34d399; }
.status-pill.live .status-dot { background: #10b981; }

.status-pill.ops { background: rgba(14, 165, 233, 0.12); color: #0284c7; }
.dark .status-pill.ops { color: #38bdf8; }
.status-pill.ops .status-dot { background: #0ea5e9; }

.status-pill.building { background: rgba(139, 92, 246, 0.12); color: #7c3aed; }
.dark .status-pill.building { color: #a78bfa; }
.status-pill.building .status-dot { background: #8b5cf6; }

.project-name {
  margin: 0 0 0.55rem;
  font-size: 1.12rem;
  font-weight: 750;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-1);
}

.project-summary {
  margin: 0 0 0.95rem;
  font-size: 0.89rem;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}

.highlight-list {
  margin: 0 0 1.15rem;
  padding-left: 1.1rem;
  font-size: 0.84rem;
  line-height: 1.66;
  color: var(--vp-c-text-2);
  flex: 1;
}

.highlight-list li {
  margin-bottom: 0.3rem;
}

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
  margin-bottom: 1.15rem;
}

.stack-pill {
  font-size: 0.74rem;
  font-weight: 500;
  padding: 0.18rem 0.56rem;
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--vp-c-divider);
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.44rem 0.92rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-solid);
  color: var(--vp-c-text-1);
  transition: transform 0.2s var(--hai-ease), border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.action-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.action-btn.primary {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #06b6d4 100%);
  border-color: transparent;
  color: #fff;
}

.action-btn.primary:hover {
  color: #fff;
  box-shadow: 0 8px 18px -4px rgba(37, 99, 235, 0.32);
}

.cta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.75rem 2rem;
  border-radius: 22px;
  border: 1px solid var(--hai-card-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
}

.cta-title {
  font-size: 1.1rem;
  font-weight: 750;
  color: var(--vp-c-text-1);
  margin-bottom: 0.25rem;
}

.cta-desc {
  margin: 0;
  font-size: 0.89rem;
  color: var(--vp-c-text-2);
}

.cta-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
