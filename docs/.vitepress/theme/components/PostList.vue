<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as posts } from '../posts.data'

const selectedTag = ref<string>('全部')
const keyword = ref<string>('')

const tagCounts = computed(() => {
  const map = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      map.set(tag, (map.get(tag) || 0) + 1)
    }
  }
  const sorted = Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  return [{ name: '全部', count: posts.length }, ...sorted.map(([name, count]) => ({ name, count }))]
})

const filteredPosts = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return posts.filter((post) => {
    const matchTag = selectedTag.value === '全部' || post.tags.includes(selectedTag.value)
    if (!matchTag) return false
    if (!q) return true
    return (
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
    )
  })
})

const showFeatured = computed(() => selectedTag.value === '全部' && !keyword.value.trim() && filteredPosts.value.length > 0)
const featuredPost = computed(() => (showFeatured.value ? filteredPosts.value[0] : null))
const gridPosts = computed(() => (showFeatured.value ? filteredPosts.value.slice(1) : filteredPosts.value))
</script>

<template>
  <div class="hai-page-shell">
    <div class="posts-page hai-section">
      <!-- Editorial Header -->
      <header class="page-hero">
        <div class="page-hero-top">
          <div>
            <span class="eyebrow">WRITING ARCHIVE</span>
            <h1 class="page-title">全部文章</h1>
            <p class="page-subtitle">
              记录前端工程化、AI Agent 实战与轻量基础设施运维经验，按发布时间倒序整理。
            </p>
          </div>
          <a href="/rss.xml" target="_blank" rel="noreferrer" class="rss-pill">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M4 11a9 9 0 0 1 9 9" />
              <path d="M4 4a16 16 0 0 1 16 16" />
              <circle cx="5" cy="19" r="1.5" fill="currentColor" />
            </svg>
            <span>RSS 订阅</span>
          </a>
        </div>

        <!-- Search & Tag Filters -->
        <div class="controls-bar">
          <div class="search-box">
            <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="keyword"
              type="search"
              placeholder="按标题、简介或标签筛选文章..."
              aria-label="筛选文章"
            />
            <span class="result-count">{{ filteredPosts.length }} 篇</span>
          </div>

          <div v-if="tagCounts.length > 1" class="tag-bar">
            <button
              v-for="tag in tagCounts"
              :key="tag.name"
              type="button"
              class="tag-btn"
              :class="{ active: selectedTag === tag.name }"
              @click="selectedTag = tag.name"
            >
              <span>{{ tag.name }}</span>
              <span class="tag-count">{{ tag.count }}</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Featured Latest Post -->
      <a v-if="featuredPost" :href="featuredPost.url" class="featured-card">
        <div class="featured-accent" aria-hidden="true" />
        <div class="featured-body">
          <div class="featured-top">
            <div class="featured-meta">
              <span class="badge-featured">最新发布</span>
              <span>{{ featuredPost.date }}</span>
              <span class="dot">·</span>
              <span>约 {{ featuredPost.readingTime }} 分钟阅读</span>
              <span v-if="featuredPost.wordCount" class="dot">·</span>
              <span v-if="featuredPost.wordCount">{{ featuredPost.wordCount }} 字</span>
            </div>
            <span class="card-arrow">阅读全文 →</span>
          </div>

          <h2 class="featured-title">{{ featuredPost.title }}</h2>
          <p v-if="featuredPost.description" class="featured-desc">{{ featuredPost.description }}</p>

          <div v-if="featuredPost.tags.length" class="card-tags">
            <span v-for="tag in featuredPost.tags" :key="tag" class="post-tag">
              # {{ tag }}
            </span>
          </div>
        </div>
      </a>

      <!-- Grid Posts -->
      <div v-if="gridPosts.length" class="post-grid">
        <a
          v-for="post in gridPosts"
          :key="post.url"
          :href="post.url"
          class="post-card"
        >
          <div class="post-meta">
            <div class="meta-left">
              <span>{{ post.date }}</span>
              <span class="dot">·</span>
              <span>约 {{ post.readingTime }} 分钟</span>
            </div>
            <span class="mini-arrow">↗</span>
          </div>
          <h3 class="post-title">{{ post.title }}</h3>
          <p v-if="post.description" class="post-desc">{{ post.description }}</p>
          <div v-if="post.tags.length" class="card-tags">
            <span v-for="tag in post.tags" :key="tag" class="post-tag">
              # {{ tag }}
            </span>
          </div>
        </a>
      </div>

      <!-- Empty State -->
      <div v-if="filteredPosts.length === 0" class="empty-state">
        <div class="empty-title">没有匹配到相关文章</div>
        <p class="empty-desc">可以换个关键词，或重置标签筛选查看全部内容。</p>
        <button type="button" class="reset-btn" @click="selectedTag = '全部'; keyword = ''">
          重置筛选
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-hero {
  margin-bottom: 2.25rem;
}

.page-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.6rem;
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
  margin: 0 0 0.55rem;
  font-size: clamp(2rem, 3.4vw, 2.65rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--vp-c-text-1);
  line-height: 1.18;
}

.page-subtitle {
  margin: 0;
  font-size: 0.98rem;
  color: var(--vp-c-text-2);
  line-height: 1.7;
  max-width: 640px;
}

.rss-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.52rem 1.05rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--vp-c-brand-1);
  background: var(--hai-card-bg);
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 28%, var(--hai-card-border));
  box-shadow: var(--hai-card-shadow);
  transition: transform 0.25s var(--hai-ease), background-color 0.2s ease, color 0.2s ease;
}

.rss-pill:hover {
  transform: translateY(-2px);
  background: var(--vp-c-brand-1);
  color: #fff;
}

.controls-bar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.search-box {
  display: flex;
  align-items: center;
  max-width: 460px;
  border-radius: 14px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  padding: 0 0.95rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-box:focus-within {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}

.search-icon {
  color: var(--vp-c-text-3);
  flex-shrink: 0;
}

.search-box input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  padding: 0.72rem 0.65rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}

.search-box input::placeholder {
  color: var(--vp-c-text-3);
}

.result-count {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.18rem 0.58rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  flex-shrink: 0;
}

.tag-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.36rem 0.85rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 500;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.2s var(--hai-ease);
}

.tag-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tag-btn.active {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #06b6d4 100%);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.36);
}

.tag-count {
  font-size: 0.74rem;
  opacity: 0.8;
}

/* Featured Card */
.featured-card {
  display: block;
  overflow: hidden;
  margin-bottom: 1.5rem;
  border-radius: 22px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 28%, var(--hai-card-border));
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  text-decoration: none !important;
  transition: transform 0.3s var(--hai-ease), border-color 0.25s ease, box-shadow 0.3s var(--hai-ease);
}

.featured-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.featured-accent {
  height: 3px;
  background: linear-gradient(90deg, #2563eb 0%, #6366f1 50%, #06b6d4 100%);
}

.featured-body {
  padding: 1.85rem 2rem;
}

.featured-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.featured-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.badge-featured {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.16rem 0.62rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #fff;
}

.card-arrow {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.featured-title {
  margin: 0 0 0.7rem;
  font-size: clamp(1.25rem, 2.2vw, 1.55rem);
  font-weight: 800;
  line-height: 1.38;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.featured-desc {
  margin: 0 0 1.25rem;
  font-size: 0.95rem;
  line-height: 1.74;
  color: var(--vp-c-text-2);
  max-width: 780px;
}

/* Grid Cards */
.post-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.post-card {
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

.post-card:hover {
  transform: translateY(-4px);
  border-color: var(--hai-card-border-hover);
  box-shadow: var(--hai-card-inset), var(--hai-card-hover-shadow);
}

.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.72rem;
}

.meta-left {
  display: flex;
  align-items: center;
  gap: 0.42rem;
}

.dot {
  opacity: 0.45;
}

.mini-arrow {
  color: var(--vp-c-text-3);
  transition: transform 0.25s var(--hai-ease), color 0.2s ease;
}

.post-card:hover .mini-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(3px, -3px);
}

.post-title {
  margin: 0 0 0.55rem;
  font-size: 1.12rem;
  font-weight: 750;
  line-height: 1.46;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.post-desc {
  margin: 0 0 1.2rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  line-height: 1.7;
  flex: 1;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.post-tag {
  font-size: 0.76rem;
  font-weight: 500;
  padding: 0.18rem 0.6rem;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.empty-state {
  text-align: center;
  padding: 3.5rem 1.5rem;
  border-radius: 20px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.empty-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.35rem;
}

.empty-desc {
  margin: 0 0 1rem;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.reset-btn {
  padding: 0.48rem 1.1rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
