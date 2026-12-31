<script setup lang="ts">
const stackGroups = [
  {
    title: '前端工程与框架',
    items: ['JavaScript', 'TypeScript', 'Vue 3', 'Vite', 'VitePress', 'Frontend Monitoring', 'Web Performance']
  },
  {
    title: 'AI 与自动化工作流',
    items: ['Coding Agent', 'Hermes Agent', 'SSE Streaming UI', 'Tool Calling', 'Prompt Engineering', 'MCP / Skills']
  },
  {
    title: '基础设施与运维',
    items: ['GitHub Actions', 'Docker Compose', 'Caddy', 'Tencent Cloud', 'RSS Automation', 'Linux Ops']
  }
]

const pillars = [
  {
    step: '01',
    title: '前端架构与可观测性',
    desc: '深入 Vue 3 响应式边界、工程化治理、前端防护与用户行为监控，把隐性坑点整理为可落地的检查清单。'
  },
  {
    step: '02',
    title: 'AI Agent 工程落地',
    desc: '不只停留在对话框问答，而是把 Coding Agent、Hermes Agent 与研发规范、流式交互和自动发布串成稳定闭环。'
  },
  {
    step: '03',
    title: '极简个人基础设施',
    desc: '用 GitHub + VitePress + 腾讯云轻量服务器搭出低成本、高可控、自动化运行的个人知识与演示阵地。'
  }
]
</script>

<template>
  <div class="about-page hai-section">
    <!-- Profile Hero Card -->
    <section class="profile-card">
      <div class="profile-avatar">
        <img src="/logo.svg" alt="Haiyingshi" width="76" height="76" />
      </div>
      <div class="profile-body">
        <div class="status-badge">
          <span class="pulse-dot" />
          <span>持续迭代前端工程 &amp; AI Agent 自动化体系</span>
        </div>
        <h1 class="profile-name">你好，我是 Haiyingshi</h1>
        <p class="profile-bio">
          一名关注 <strong>前端工程化、Vue 3 / JavaScript、前端可观测性与 AI 工具实践</strong> 的开发者。习惯把真实项目里踩过的坑、跑通的自动化流程沉淀成可复用的文章与工具。
        </p>
        <div class="profile-actions">
          <a href="https://github.com/haiyingshi" target="_blank" rel="noreferrer" class="p-btn primary">
            GitHub 主页 ↗
          </a>
          <a href="/posts/" class="p-btn">阅读文章</a>
          <a href="/projects/" class="p-btn">查看项目</a>
          <a href="/rss.xml" target="_blank" rel="noreferrer" class="p-btn">订阅 RSS</a>
        </div>
      </div>
    </section>

    <!-- Focus Pillars -->
    <section class="about-block">
      <span class="eyebrow">WHAT I WRITE &amp; BUILD</span>
      <h2 class="block-title">这个博客长期记录什么</h2>
      <div class="pillars-grid">
        <div v-for="item in pillars" :key="item.step" class="pillar-card">
          <span class="pillar-step">{{ item.step }}</span>
          <h3 class="pillar-title">{{ item.title }}</h3>
          <p class="pillar-desc">{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Tech Stack Matrix -->
    <section class="about-block">
      <span class="eyebrow">TECH STACK</span>
      <h2 class="block-title">常用技术与工具矩阵</h2>
      <div class="stack-grid">
        <div v-for="group in stackGroups" :key="group.title" class="stack-card">
          <h3 class="stack-title">{{ group.title }}</h3>
          <div class="stack-pills">
            <span v-for="tech in group.items" :key="tech" class="stack-pill">{{ tech }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Connect Cards -->
    <section class="about-block">
      <span class="eyebrow">CONNECT &amp; SUBSCRIBE</span>
      <h2 class="block-title">联系与订阅方式</h2>
      <div class="connect-grid">
        <a href="https://github.com/haiyingshi" target="_blank" rel="noreferrer" class="connect-card">
          <div class="connect-label">GitHub</div>
          <div class="connect-value">github.com/haiyingshi ↗</div>
          <p class="connect-desc">查看开源项目、主页动态或通过 Issue 交流技术问题。</p>
        </a>
        <a href="/rss.xml" target="_blank" rel="noreferrer" class="connect-card">
          <div class="connect-label">RSS Feed</div>
          <div class="connect-value">haiyingshi.github.io/rss.xml ↗</div>
          <p class="connect-desc">支持主流 RSS 阅读器，新文章上线后第一时间获取全文推送。</p>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.profile-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  border-radius: 24px;
  border: 1px solid var(--hai-card-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
  margin-bottom: 3rem;
}

@media (min-width: 720px) {
  .profile-card {
    flex-direction: row;
    align-items: center;
    padding: 2.5rem;
    gap: 2.25rem;
  }
}

.profile-avatar {
  flex-shrink: 0;
  width: 88px;
  height: 88px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--hai-card-border);
  box-shadow: var(--hai-card-shadow);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.24rem 0.72rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.75rem;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
}

.profile-name {
  margin: 0 0 0.65rem;
  font-size: clamp(1.75rem, 3vw, 2.3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.profile-bio {
  margin: 0 0 1.35rem;
  font-size: 0.96rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
  max-width: 680px;
}

.profile-bio strong {
  color: var(--vp-c-text-1);
}

.profile-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.p-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.48rem 1.05rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  transition: all 0.2s ease;
}

.p-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.p-btn.primary {
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  border-color: transparent;
  color: #fff;
}

.p-btn.primary:hover {
  color: #fff;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
}

.about-block {
  margin-bottom: 3rem;
}

.eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.block-title {
  margin: 0 0 1.25rem;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.pillars-grid,
.stack-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 820px) {
  .pillars-grid,
  .stack-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.pillar-card,
.stack-card {
  padding: 1.5rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
}

.pillar-step {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  font-size: 0.78rem;
  font-weight: 800;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.85rem;
}

.pillar-title,
.stack-title {
  margin: 0 0 0.55rem;
  font-size: 1.06rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.pillar-desc {
  margin: 0;
  font-size: 0.89rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.stack-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.85rem;
}

.stack-pill {
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.25rem 0.68rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
}

.connect-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 720px) {
  .connect-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.connect-card {
  display: block;
  padding: 1.5rem 1.65rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
  text-decoration: none !important;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.connect-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hai-card-hover-shadow);
}

.connect-label {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.connect-value {
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.4rem;
}

.connect-desc {
  margin: 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
