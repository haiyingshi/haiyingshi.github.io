<script setup lang="ts">
import { computed } from 'vue'
import { data as posts } from '../posts.data'

const latestPosts = computed(() => posts.slice(0, 4))
const totalPosts = computed(() => posts.length)
const totalTags = computed(() => {
  const set = new Set<string>()
  for (const post of posts) {
    for (const tag of post.tags) set.add(tag)
  }
  return set.size
})
</script>

<template>
  <div class="home-showcase">
    <!-- Metrics Strip -->
    <section class="metrics-strip">
      <div class="metric-item">
        <span class="metric-value">{{ totalPosts }}</span>
        <span class="metric-label">原创技术文章</span>
      </div>
      <div class="metric-divider" />
      <div class="metric-item">
        <span class="metric-value">{{ totalTags }}</span>
        <span class="metric-label">技术标签主题</span>
      </div>
      <div class="metric-divider" />
      <div class="metric-item">
        <span class="metric-value">08:30</span>
        <span class="metric-label">每日 AI 专栏巡检</span>
      </div>
      <div class="metric-divider" />
      <div class="metric-item">
        <span class="metric-value">2×</span>
        <span class="metric-label">Pages + 腾讯云双通道</span>
      </div>
    </section>

    <!-- Latest Posts Bento -->
    <section class="showcase-block">
      <div class="section-head">
        <div>
          <span class="section-eyebrow">LATEST WRITING</span>
          <h2 class="section-title">最新技术文章</h2>
        </div>
        <a href="/posts/" class="section-more">
          <span>查看全部文章</span>
          <span class="arrow">→</span>
        </a>
      </div>

      <div class="latest-grid">
        <a
          v-for="(post, idx) in latestPosts"
          :key="post.url"
          :href="post.url"
          class="latest-card"
          :class="{ featured: idx === 0 }"
        >
          <div class="latest-top">
            <div class="latest-meta">
              <span v-if="idx === 0" class="badge-new">NEW</span>
              <span>{{ post.date }}</span>
              <span class="dot">·</span>
              <span>约 {{ post.readingTime }} 分钟</span>
            </div>
            <span class="card-arrow">↗</span>
          </div>

          <h3 class="latest-title">{{ post.title }}</h3>
          <p v-if="post.description" class="latest-desc">{{ post.description }}</p>

          <div v-if="post.tags.length" class="latest-tags">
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
          <span class="section-eyebrow">PERSONAL STACK</span>
          <h2 class="arch-title">用极简自动化，串联代码、写作与基础设施</h2>
          <p class="arch-desc">
            本地 VitePress 撰写并校验 → GitHub Actions 自动构建发布与 RSS 同步 → GitHub 主页自动刷新，同时预留腾讯云 4C4G + Hermes Agent 运维扩展能力。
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
              <div class="node-sub">VitePress · Markdown · RSS</div>
            </div>
          </div>
          <div class="arch-node">
            <div class="node-step">02</div>
            <div>
              <div class="node-name">CI/CD &amp; Profile Sync</div>
              <div class="node-sub">GitHub Pages · Auto README</div>
            </div>
          </div>
          <div class="arch-node">
            <div class="node-step">03</div>
            <div>
              <div class="node-name">Cloud &amp; Hermes Ops</div>
              <div class="node-sub">Tencent 4C4G · Docker · Caddy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-showcase {
  max-width: 1152px;
  margin: 0 auto;
  padding: 1.25rem 24px 5rem;
}

@media (min-width: 640px) {
  .home-showcase {
    padding: 1.5rem 48px 5.5rem;
  }
}

@media (min-width: 960px) {
  .home-showcase {
    padding: 2rem 64px 6rem;
  }
}

.metrics-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.35rem 1.75rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
  margin-bottom: 3.5rem;
}

@media (min-width: 768px) {
  .metrics-strip {
    grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
    align-items: center;
  }
}

.metric-divider {
  display: none;
}

@media (min-width: 768px) {
  .metric-divider {
    display: block;
    width: 1px;
    height: 36px;
    background: var(--vp-c-divider);
  }
}

.metric-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.2rem;
}

.metric-value {
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: linear-gradient(125deg, var(--vp-c-brand-1), #06b6d4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.metric-label {
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.showcase-block {
  margin-top: 3.5rem;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.section-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.section-title {
  margin: 0;
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.section-more {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  transition: all 0.2s ease;
}

.section-more:hover {
  transform: translateX(2px);
}

.latest-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 768px) {
  .latest-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.latest-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.6rem;
  border-radius: 18px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
  text-decoration: none !important;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.latest-card.featured {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 35%, var(--hai-card-border));
}

.latest-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hai-card-hover-shadow);
}

.latest-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.latest-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.badge-new {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 0.1rem 0.48rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #fff;
}

.dot {
  opacity: 0.5;
}

.card-arrow {
  font-size: 1rem;
  color: var(--vp-c-text-3);
  transition: transform 0.2s ease, color 0.2s ease;
}

.latest-card:hover .card-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(2px, -2px);
}

.latest-title {
  margin: 0 0 0.55rem;
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.latest-desc {
  margin: 0 0 1.1rem;
  font-size: 0.9rem;
  line-height: 1.68;
  color: var(--vp-c-text-2);
  flex: 1;
}

.latest-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag-pill {
  font-size: 0.76rem;
  font-weight: 500;
  padding: 0.16rem 0.58rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

/* Architecture Banner */
.arch-banner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 2rem;
  border-radius: 22px;
  border: 1px solid var(--hai-card-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-shadow);
}

@media (min-width: 860px) {
  .arch-banner {
    grid-template-columns: 1.25fr 1fr;
    align-items: center;
    padding: 2.4rem 2.5rem;
  }
}

.arch-title {
  margin: 0 0 0.75rem;
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.arch-desc {
  margin: 0 0 1.35rem;
  font-size: 0.93rem;
  line-height: 1.75;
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
  padding: 0.52rem 1.05rem;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  transition: all 0.2s ease;
}

.arch-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.arch-btn.primary {
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  border-color: transparent;
  color: #fff;
}

.arch-btn.primary:hover {
  color: #fff;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.26);
}

.arch-nodes {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.arch-node {
  display: flex;
  align-items: center;
  gap: 0.95rem;
  padding: 0.95rem 1.15rem;
  border-radius: 14px;
  border: 1px solid var(--hai-card-border);
  background: var(--vp-c-bg);
}

.node-step {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 10px;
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
  margin-top: 0.1rem;
}
</style>
