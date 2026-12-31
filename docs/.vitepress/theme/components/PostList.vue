<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as posts } from '../posts.data'

const selectedTag = ref<string>('全部')

const allTags = computed(() => {
  const set = new Set<string>()
  for (const post of posts) {
    for (const tag of post.tags) {
      set.add(tag)
    }
  }
  return ['全部', ...Array.from(set)]
})

const filteredPosts = computed(() => {
  if (selectedTag.value === '全部') return posts
  return posts.filter((post) => post.tags.includes(selectedTag.value))
})
</script>

<template>
  <div class="post-list-wrapper">
    <div v-if="allTags.length > 1" class="tag-bar">
      <button
        v-for="tag in allTags"
        :key="tag"
        type="button"
        class="tag-btn"
        :class="{ active: selectedTag === tag }"
        @click="selectedTag = tag"
      >
        {{ tag }}
      </button>
    </div>

    <div class="post-cards">
      <a
        v-for="post in filteredPosts"
        :key="post.url"
        :href="post.url"
        class="post-card"
      >
        <div class="post-meta">
          <span class="post-date">{{ post.date }}</span>
          <div class="post-tags">
            <span v-for="tag in post.tags" :key="tag" class="post-tag">
              #{{ tag }}
            </span>
          </div>
        </div>
        <h3 class="post-title">{{ post.title }}</h3>
        <p v-if="post.description" class="post-desc">{{ post.description }}</p>
      </a>
    </div>
  </div>
</template>

<style scoped>
.post-list-wrapper {
  margin-top: 1.5rem;
}

.tag-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.tag-btn {
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.85rem;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.2s ease;
}

.tag-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tag-btn.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.post-cards {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-card {
  display: block;
  padding: 1.25rem 1.5rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.post-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.5rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
}

.post-tag {
  color: var(--vp-c-brand-1);
}

.post-title {
  margin: 0 0 0.4rem !important;
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  border-top: none !important;
  padding-top: 0 !important;
}

.post-desc {
  margin: 0 !important;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
