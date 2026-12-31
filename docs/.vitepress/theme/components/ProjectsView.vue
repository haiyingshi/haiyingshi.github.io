<script setup lang="ts">
interface ProjectCard {
  name: string
  category: 'live' | 'lab'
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
    status: '已上线 · 开源',
    statusType: 'live',
    summary: '基于 VitePress 打造的个人技术博客体系，集成文章时间排序、全文搜索、自动 RSS/Sitemap 与双通道 CI/CD 部署。',
    highlights: [
      'GitHub Pages 与腾讯云轻量服务器双通道自动发布流水线',
      '每日 08:30 自动化巡检与 AI 工程专题写作闭环'
    ],
    stack: ['VitePress', 'Vue 3', 'TypeScript', 'GitHub Actions'],
    primaryLink: { text: '仓库源码', href: 'https://github.com/haiyingshi/haiyingshi.github.io', external: true },
    secondaryLink: { text: '架构复盘', href: '/posts/2026-12-31-blog-architecture' }
  },
  {
    name: 'haiyingshi (Profile Hub)',
    category: 'live',
    status: '自动运行中',
    statusType: 'live',
    summary: 'GitHub 个人主页门面仓库，支持深浅色自托管 SVG 视觉与每日定时拉取博客 RSS 自动刷新最新文章列表。',
    highlights: [
      '零第三方图床依赖，深浅模式自适应视觉卡片',
      '博客部署后自动触发 workflow_dispatch 实时同步'
    ],
    stack: ['Node.js', 'RSS Sync', 'GitHub Actions', 'SVG'],
    primaryLink: { text: '查看主页', href: 'https://github.com/haiyingshi', external: true },
    secondaryLink: { text: '仓库源码', href: 'https://github.com/haiyingshi/haiyingshi', external: true }
  },
  {
    name: 'tencent-ops & Hermes Agent',
    category: 'live',
    status: '运维体系',
    statusType: 'ops',
    summary: '面向 4核4G 腾讯云轻量服务器的轻量容器化运维与 AI 自动化方案，整合 Caddy、Uptime Kuma、Umami、Artalk 与 Hermes Agent。',
    highlights: [
      'Docker Compose 模块化按需启用，低内存占用不抢占 Agent 资源',
      'Hermes Cron 定时磁盘巡检 + 碎片笔记一键转 VitePress 草稿'
    ],
    stack: ['Docker Compose', 'Caddy', 'Hermes Agent', 'Shell'],
    primaryLink: { text: '运维实战文章', href: '/posts/2026-12-31-hermes-agent-ops' }
  },
  {
    name: 'frontguard',
    category: 'lab',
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
  <div class="projects-page hai-section">
    <header class="page-hero">
      <span class="eyebrow">PROJECTS &amp; SYSTEMS</span>
      <h1 class="page-title">项目展示</h1>
      <p class="page-subtitle">
        这里汇总正在运行中的个人基础设施项目，以及持续打磨中的前端工程与 AI 工具实验。目标是用「开源代码 ⇄ 在线演示 ⇄ 技术复盘」形成长期可沉淀的作品集。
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
</template>

<style scoped>
.page-hero {
  margin-bottom: 2.75rem;
}

.eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.45rem;
}

.page-title {
  margin: 0 0 0.6rem;
  font-size: clamp(1.9rem, 3.2vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.page-subtitle {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.72;
  color: var(--vp-c-text-2);
  max-width: 720px;
}

.group-block {
  margin-bottom: 3rem;
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.group-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.group-count {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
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
  padding: 1.5rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hai-card-hover-shadow);
}

.card-top {
  margin-bottom: 0.85rem;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.status-pill.live {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
}

.dark .status-pill.live {
  color: #34d399;
}

.status-pill.live .status-dot {
  background: #10b981;
}

.status-pill.ops {
  background: rgba(14, 165, 233, 0.12);
  color: #0284c7;
}

.dark .status-pill.ops {
  color: #38bdf8;
}

.status-pill.ops .status-dot {
  background: #0ea5e9;
}

.status-pill.building {
  background: rgba(139, 92, 246, 0.12);
  color: #7c3aed;
}

.dark .status-pill.building {
  color: #a78bfa;
}

.status-pill.building .status-dot {
  background: #8b5cf6;
}

.project-name {
  margin: 0 0 0.55rem;
  font-size: 1.15rem;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-1);
}

.project-summary {
  margin: 0 0 0.9rem;
  font-size: 0.89rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.highlight-list {
  margin: 0 0 1.1rem;
  padding-left: 1.1rem;
  font-size: 0.84rem;
  line-height: 1.65;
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
  padding: 0.16rem 0.55rem;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--vp-c-divider);
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.4rem 0.88rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  transition: all 0.2s ease;
}

.action-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.action-btn.primary {
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  border-color: transparent;
  color: #fff;
}

.action-btn.primary:hover {
  color: #fff;
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.24);
}

.cta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.65rem 1.85rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
}

.cta-title {
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.25rem;
}

.cta-desc {
  margin: 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cta-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
