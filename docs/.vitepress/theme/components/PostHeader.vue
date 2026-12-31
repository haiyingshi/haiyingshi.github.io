<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useData } from 'vitepress'
import { data as posts } from '../posts.data'

const route = useRoute()
const { frontmatter } = useData()

const isPostDetail = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  return path.startsWith('/posts/') && path !== '/posts/' && path !== '/posts/index'
})

const currentPost = computed(() => {
  const normalized = route.path.replace(/\.html$/, '')
  return posts.find((p) => p.url.replace(/\.html$/, '') === normalized)
})

const displayDate = computed(() => {
  if (currentPost.value?.date) return currentPost.value.date
  const raw = frontmatter.value.date
  if (!raw) return ''
  return String(raw).slice(0, 10)
})

const displayTags = computed<string[]>(() => {
  if (currentPost.value?.tags?.length) return currentPost.value.tags
  return Array.isArray(frontmatter.value.tags) ? frontmatter.value.tags.map(String) : []
})

const progress = ref(0)

function updateProgress() {
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop
  const total = doc.scrollHeight - window.innerHeight
  progress.value = total > 0 ? Math.min(100, Math.max(0, (scrollTop / total) * 100)) : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <template v-if="isPostDetail">
    <div class="reading-progress" :style="{ width: `${progress}%` }" aria-hidden="true" />
    <div class="post-detail-header">
      <div class="post-breadcrumb-row">
        <a href="/posts/" class="back-link">
          <span class="back-arrow">←</span>
          <span>返回全部文章</span>
        </a>
        <div class="post-meta-chips">
          <span v-if="displayDate" class="meta-chip">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {{ displayDate }}
          </span>
          <span v-if="currentPost?.readingTime" class="meta-chip">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15 15" />
            </svg>
            约 {{ currentPost.readingTime }} 分钟阅读
          </span>
          <span v-if="currentPost?.wordCount" class="meta-chip">
            {{ currentPost.wordCount }} 字
          </span>
        </div>
      </div>

      <div v-if="displayTags.length" class="post-header-tags">
        <span v-for="tag in displayTags" :key="tag" class="header-tag">
          # {{ tag }}
        </span>
      </div>
    </div>
  </template>
</template>

<style scoped>
.reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  z-index: 60;
  background: linear-gradient(90deg, #2563eb 0%, #6366f1 50%, #06b6d4 100%);
  box-shadow: 0 0 10px rgba(37, 99, 235, 0.45);
  transition: width 0.1s linear;
  pointer-events: none;
}

.post-detail-header {
  margin-bottom: 1.75rem;
  padding: 1rem 1.2rem;
  border-radius: 16px;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
}

.post-breadcrumb-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
  padding: 0.28rem 0.72rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  transition: all 0.2s ease;
}

.back-link:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.back-arrow {
  transition: transform 0.2s ease;
}

.back-link:hover .back-arrow {
  transform: translateX(-2px);
}

.post-meta-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem;
  font-size: 0.83rem;
  color: var(--vp-c-text-2);
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.post-header-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.header-tag {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.18rem 0.64rem;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
</style>
