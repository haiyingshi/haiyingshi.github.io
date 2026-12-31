<script setup lang="ts">
import { computed } from 'vue'
import { data as posts } from '../posts.data'

const spotlightPost = computed(() => posts[0] || null)
const recentPosts = computed(() => posts.slice(1, 5))
const totalPosts = computed(() => posts.length)
</script>

<template>
  <div class="home-showcase">
    <!-- Three Bespoke Focus Pillar Cards -->
    <section class="pillars-grid">
      <div class="pillar-card">
        <div class="pillar-icon blue">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <h3 class="pillar-title">前端工程与可观测性</h3>
        <p class="pillar-desc">
          围绕 Vue 3、TypeScript 工程化、前端异常监控与运行时防护，沉淀可直接落地的架构设计与性能实践。
        </p>
      </div>

      <div class="pillar-card">
        <div class="pillar-icon indigo">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        </div>
        <h3 class="pillar-title">AI Agent 与研发提效</h3>
        <p class="pillar-desc">
          深入探索 Coding Agent、SSE 流式交互状态机与 Hermes Agent 工作流，把 AI 真正嵌入开发与发布链路。
        </p>
      </div>

      <div class="pillar-card">
        <div class="pillar-icon cyan">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="7" rx="2" />
            <rect x="2" y="14" width="20" height="7" rx="2" />
            <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
            <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
          </svg>
        </div>
        <h3 class="pillar-title">轻量个人基础设施</h3>
        <p class="pillar-desc">
          GitHub + VitePress + 腾讯云轻量服务器，用极简配置打通自动构建、RSS 同步、容器托管与服务监控闭环。
        </p>
      </div>
    </section>

    <!-- Editorial Latest Writing -->
    <section class="showcase-block">
      <div class="section-head">
        <div>
          <span class="section-eyebrow">LATEST WRITING</span>
          <h2 class="section-title">最新技术文章</h2>
        </div>
        <a href="/posts/" class="section-more">
          <span>浏览全部 {{ totalPosts }} 篇文章</span>
          <span class="arrow">→</span>
        </a>
      </div>

      <!-- Spotlight Card -->
      <a v-if="spotlightPost" :href="spotlightPost.url" class="spotlight-card">
        <div class="spotlight-accent" aria-hidden="true" />
        <div class="spotlight-body">
          <div class="spotlight-top">
            <div class="meta-line">
              <span class="badge-new">最新精选</span>
              <span>{{ spotlightPost.date }}</span>
              <span class="dot">·</span>
              <span>约 {{ spotlightPost.readingTime }} 分钟阅读</span>
              <span v-if="spotlightPost.wordCount" class="dot">·</span>
              <span v-if="spotlightPost.wordCount">{{ spotlightPost.wordCount }} 字</span>
            </div>
            <span class="read-cue">阅读全文 →</span>
          </div>

          <h3 class="spotlight-title">{{ spotlightPost.title }}</h3>
          <p v-if="spotlightPost.description" class="spotlight-desc">{{ spotlightPost.description }}</p>

          <div v-if="spotlightPost.tags.length" class="tag-row">
            <span v-for="tag in spotlightPost.tags" :key="tag" class="tag-pill">
              # {{ tag }}
            </span>
          </div>
        </div>
      </a>

      <!-- Recent 2-column Grid -->
      <div v-if="recentPosts.length" class="recent-grid">
        <a
          v-for="post in recentPosts"
          :key="post.url"
          :href="post.url"
          class="recent-card"
        >
          <div class="recent-top">
            <div class="meta-line">
              <span>{{ post.date }}</span>
              <span class="dot">·</span>
              <span>约 {{ post.readingTime }} 分钟</span>
            </div>
            <span class="card-arrow">↗</span>
          </div>
          <h3 class="recent-title">{{ post.title }}</h3>
          <p v-if="post.description" class="recent-desc">{{ post.description }}</p>
          <div v-if="post.tags.length" class="tag-row">
            <span v-for="tag in post.tags.slice(0, 3)" :key="tag" class="tag-pill">
              # {{ tag }}
            </span>
          </div>
        </a>
      </div>
    </section>

    <!-- Engineering Architecture Strip -->
    <section class="showcase-block">
      <div class="arch-banner">
        <div class="arch-copy">
          <span class="section-eyebrow">PERSONAL ARCHITECTURE</span>
          <h2 class="arch-title">让写作、开源与个人服务自然形成闭环</h2>
          <p class="arch-desc">
            本地用 VitePress 专注输出与验证，推送后由 GitHub Actions 自动发布至 GitHub Pages 并同步更新个人主页，同时保留腾讯云轻量服务器与 Hermes Agent 扩展能力。
          </p>
          <div class="arch-actions">
            <a href="/projects/" class="arch-btn primary">浏览项目体系 →</a>
            <a href="/about/" class="arch-btn">关于 Haiyingshi</a>
            <a href="/rss.xml" target="_blank" rel="noreferrer" class="arch-btn">RSS 订阅</a>
          </div>
        </div>
        <div class="arch-nodes">
          <div class="arch-node">
            <div class="node-step">01</div>
            <div>
              <div class="node-name">Write &amp; Build</div>
              <div class="node-sub">VitePress · Markdown · RSS / Sitemap</div>
            </div>
          </div>
          <div class="arch-node">
            <div class="node-step">02</div>
            <div>
              <div class="node-name">CI/CD &amp; Profile Sync</div>
              <div class="node-sub">GitHub Pages · Auto Profile Showcase</div>
            </div>
          </div>
          <div class="arch-node">
            <div class="node-step">03</div>
            <div>
              <div class="node-name">Cloud &amp; Agent Ops</div>
              <div class="node-sub">Tencent 4C4G · Docker · Caddy · Hermes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-showcase {
  position: relative;
  z-index: 1;
  max-width: 1152px;
  margin: 0 auto;
  padding: 1rem 24px 5.5rem;
}

@media (min-width: 640px) {
  .home-showcase {
    padding: 1.5rem 48px 6rem;
  }
}

@media (min-width: 960px) {
  .home-showcase {
    padding: 1.75rem 64px 6.5rem;
  }
}

/* Focus Pillar Cards */
.pillars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 820px) {
  .pillars-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.pillar-card {
  position: relative;
  padding: 1.65rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  backdrop-filter: blur(10px);
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.pillar-card:hover {
  transform: translateY(-4px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.pillar-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 1.1rem;
}

.pillar-icon.blue {
  background: rgba(37, 99, 235, 0.11);
  color: #2563eb;
}
.dark .pillar-icon.blue {
  background: rgba(59, 130, 246, 0.18);
  color: #60a5fa;
}

.pillar-icon.indigo {
  background: rgba(99, 102, 241, 0.11);
  color: #4f46e5;
}
.dark .pillar-icon.indigo {
  background: rgba(129, 140, 248, 0.18);
  color: #a5b4fc;
}

.pillar-icon.cyan {
  background: rgba(6, 182, 212, 0.12);
  color: #0891b2;
}
.dark .pillar-icon.cyan {
  background: rgba(34, 211, 238, 0.16);
  color: #22d3ee;
}

.pillar-title {
  margin: 0 0 0.55rem;
  font-size: 1.06rem;
  font-weight: 750;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.pillar-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.72;
  color: var(--vp-c-text-2);
}

/* Section Headers */
.showcase-block {
  margin-top: 4.25rem;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.6rem;
}

.section-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.section-title {
  margin: 0;
  font-size: clamp(1.45rem, 2.5vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
}

.section-more {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 20%, transparent);
  transition: transform 0.2s var(--hai-ease), background-color 0.2s ease;
}

.section-more:hover {
  transform: translateX(3px);
}

/* Spotlight Card */
.spotlight-card {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 26%, var(--hai-card-border));
  background:
    radial-gradient(circle at 92% 10%, color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent), transparent 52%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  text-decoration: none !important;
  margin-bottom: 1.3rem;
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.spotlight-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.spotlight-accent {
  height: 3px;
  width: 100%;
  background: linear-gradient(90deg, #2563eb 0%, #6366f1 50%, #06b6d4 100%);
}

.spotlight-body {
  padding: 1.85rem 2rem;
}

.spotlight-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.meta-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  font-size: 0.83rem;
  color: var(--vp-c-text-2);
}

.badge-new {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.16rem 0.62rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #fff;
}

.read-cue {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.spotlight-title {
  margin: 0 0 0.7rem;
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  font-weight: 800;
  line-height: 1.38;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.spotlight-desc {
  margin: 0 0 1.25rem;
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
  max-width: 780px;
}

/* Recent Grid */
.recent-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .recent-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.recent-card {
  display: flex;
  flex-direction: column;
  padding: 1.55rem 1.7rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  text-decoration: none !important;
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.recent-card:hover {
  transform: translateY(-4px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.recent-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.dot {
  opacity: 0.45;
}

.card-arrow {
  color: var(--vp-c-text-3);
  transition: transform 0.25s var(--hai-ease), color 0.2s ease;
}

.recent-card:hover .card-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(3px, -3px);
}

.recent-title {
  margin: 0 0 0.55rem;
  font-size: 1.1rem;
  font-weight: 750;
  line-height: 1.46;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.recent-desc {
  margin: 0 0 1.2rem;
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  flex: 1;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.tag-pill {
  font-size: 0.76rem;
  font-weight: 500;
  padding: 0.18rem 0.62rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

/* Architecture Banner */
.arch-banner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 2.1rem;
  border-radius: 24px;
  border: 1px solid var(--hai-card-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 13%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
}

@media (min-width: 880px) {
  .arch-banner {
    grid-template-columns: 1.25fr 1fr;
    align-items: center;
    padding: 2.5rem 2.75rem;
  }
}

.arch-title {
  margin: 0 0 0.75rem;
  font-size: clamp(1.35rem, 2.3vw, 1.6rem);
  font-weight: 800;
  line-height: 1.32;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
}

.arch-desc {
  margin: 0 0 1.45rem;
  font-size: 0.93rem;
  line-height: 1.78;
  color: var(--vp-c-text-2);
}

.arch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.arch-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.54rem 1.15rem;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-solid);
  color: var(--vp-c-text-1);
  transition: transform 0.25s var(--hai-ease), border-color 0.2s ease, box-shadow 0.25s ease, color 0.2s ease;
}

.arch-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.arch-btn.primary {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #06b6d4 100%);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px -6px rgba(37, 99, 235, 0.36);
}

.arch-btn.primary:hover {
  color: #fff;
  box-shadow: 0 12px 26px -6px rgba(37, 99, 235, 0.48);
}

.arch-nodes {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.arch-node {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.2rem;
  border-radius: 16px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-solid);
  transition: transform 0.25s var(--hai-ease), border-color 0.2s ease;
}

.arch-node:hover {
  transform: translateX(4px);
  border-color: var(--hai-card-border-hover);
}

.node-step {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 0.8rem;
  font-weight: 800;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.node-name {
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.node-sub {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-top: 0.12rem;
}
</style>
