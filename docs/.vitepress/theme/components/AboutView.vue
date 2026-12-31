<script setup lang="ts">
const stackGroups = [
  {
    title: '前端工程与框架',
    accent: 'blue',
    items: ['JavaScript', 'TypeScript', 'Vue 3', 'Vite', 'VitePress', '前端监控', '性能优化']
  },
  {
    title: 'AI 工具与工作流',
    accent: 'indigo',
    items: ['Coding Agent', 'Hermes Agent', 'SSE 流式交互', 'Tool Calling', 'MCP / Skills']
  },
  {
    title: '服务器与自动化',
    accent: 'cyan',
    items: ['GitHub Actions', 'Docker Compose', 'Caddy', '腾讯云轻量服务器', 'Linux']
  }
]

const pillars = [
  {
    title: '前端架构与监控',
    desc: '关注 Vue 3 性能边界、工程化治理、前端防护与用户行为监控，把隐性坑点整理成可落地的排查经验。'
  },
  {
    title: 'AI 工具落地实践',
    desc: '探索 Coding Agent、流式交互状态机与个人自动化脚本，让 AI 工具真正融入日常开发与发布流程。'
  },
  {
    title: '个人站点与运维',
    desc: '用 GitHub、VitePress 和腾讯云轻量服务器搭一套简单、稳定、好维护的个人博客与实验环境。'
  }
]
</script>

<template>
  <div class="hai-page-shell">
    <div class="about-page hai-section">
      <!-- Profile Hero Card -->
      <section class="profile-card">
        <div class="profile-avatar">
          <img src="/logo.svg" alt="Haiyingshi" width="76" height="76" />
        </div>
        <div class="profile-body">
          <h1 class="profile-name">你好，我是 Haiyingshi</h1>
          <p class="profile-bio">
            一名关注 <strong>前端工程化、Vue 3 / JavaScript、前端监控与 AI 工具实践</strong> 的开发者。平时喜欢把真实项目里踩过的坑、跑通的流程整理成文章和趁手的小工具。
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
        <h2 class="block-title">这个博客记录什么</h2>
        <div class="pillars-grid">
          <div v-for="item in pillars" :key="item.title" class="pillar-card">
            <h3 class="pillar-title">{{ item.title }}</h3>
            <p class="pillar-desc">{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Tech Stack -->
      <section class="about-block">
        <h2 class="block-title">常用技术栈</h2>
        <div class="stack-grid">
          <div v-for="group in stackGroups" :key="group.title" class="stack-card">
            <div class="stack-head">
              <span class="stack-dot" :class="group.accent" />
              <h3 class="stack-title">{{ group.title }}</h3>
            </div>
            <div class="stack-pills">
              <span v-for="tech in group.items" :key="tech" class="stack-pill">{{ tech }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Connect -->
      <section class="about-block">
        <h2 class="block-title">联系与订阅</h2>
        <div class="connect-grid">
          <a href="https://github.com/haiyingshi" target="_blank" rel="noreferrer" class="connect-card">
            <div class="connect-top">
              <div class="connect-label">GitHub</div>
              <span class="connect-arrow">↗</span>
            </div>
            <div class="connect-value">github.com/haiyingshi</div>
            <p class="connect-desc">查看项目代码、近期动态，或通过 Issue 交流技术问题。</p>
          </a>
          <a href="/rss.xml" target="_blank" rel="noreferrer" class="connect-card">
            <div class="connect-top">
              <div class="connect-label">RSS 订阅</div>
              <span class="connect-arrow">↗</span>
            </div>
            <div class="connect-value">haiyingshi.github.io/rss.xml</div>
            <p class="connect-desc">支持主流 RSS 阅读器，新文章发布后自动获取更新。</p>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.profile-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  border-radius: 22px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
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
  background: var(--hai-card-solid);
  border: 1px solid var(--hai-card-border);
  box-shadow: var(--hai-card-shadow);
}

.profile-name {
  margin: 0 0 0.65rem;
  font-size: clamp(1.8rem, 3vw, 2.3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.profile-bio {
  margin: 0 0 1.4rem;
  font-size: 0.96rem;
  line-height: 1.78;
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
  padding: 0.48rem 1.08rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-solid);
  color: var(--vp-c-text-1);
  transition: transform 0.25s var(--hai-ease), border-color 0.2s ease, color 0.2s ease;
}

.p-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.p-btn.primary {
  background: #2563eb;
  background-image: linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #06b6d4 100%);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px -6px rgba(37, 99, 235, 0.34);
}

.p-btn.primary:hover {
  color: #fff;
  box-shadow: 0 12px 24px -6px rgba(37, 99, 235, 0.46);
}

.about-block {
  margin-bottom: 3rem;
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
  gap: 1.2rem;
}

@media (min-width: 820px) {
  .pillars-grid,
  .stack-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.pillar-card,
.stack-card {
  padding: 1.55rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.pillar-card:hover,
.stack-card:hover {
  transform: translateY(-3px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.pillar-title,
.stack-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.pillar-title {
  margin-bottom: 0.5rem;
}

.pillar-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.72;
  color: var(--vp-c-text-2);
}

.stack-head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.9rem;
}

.stack-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.stack-dot.blue { background: #3b82f6; }
.stack-dot.indigo { background: #6366f1; }
.stack-dot.cyan { background: #06b6d4; }

.stack-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.stack-pill {
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.26rem 0.68rem;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
}

.connect-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;
}

@media (min-width: 720px) {
  .connect-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.connect-card {
  display: block;
  padding: 1.6rem 1.75rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  text-decoration: none !important;
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.connect-card:hover {
  transform: translateY(-3px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.connect-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.38rem;
}

.connect-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.connect-arrow {
  color: var(--vp-c-text-3);
  transition: transform 0.25s var(--hai-ease), color 0.2s ease;
}

.connect-card:hover .connect-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(2px, -2px);
}

.connect-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.4rem;
}

.connect-desc {
  margin: 0;
  font-size: 0.89rem;
  color: var(--vp-c-text-2);
  line-height: 1.65;
}
</style>
