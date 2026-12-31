<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()

const isPostDetail = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  return path.startsWith('/posts/') && path !== '/posts/' && path !== '/posts/index'
})
</script>

<template>
  <div v-if="isPostDetail" class="post-footer-card">
    <div class="post-footer-text">
      <div class="post-footer-title">感谢阅读 · 欢迎订阅与交流</div>
      <p class="post-footer-desc">
        持续记录前端工程化、AI Agent 实践与轻量基础设施运维经验。欢迎通过 RSS 订阅更新，或在 GitHub 与我交流。
      </p>
    </div>
    <div class="post-footer-actions">
      <a href="/rss.xml" target="_blank" rel="noreferrer" class="footer-btn primary">
        订阅 RSS
      </a>
      <a href="https://github.com/haiyingshi" target="_blank" rel="noreferrer" class="footer-btn">
        GitHub 主页
      </a>
      <a href="/posts/" class="footer-btn">
        更多文章
      </a>
    </div>
  </div>
</template>

<style scoped>
.post-footer-card {
  margin-top: 3.25rem;
  padding: 1.55rem 1.75rem;
  border-radius: 20px;
  border: 1px solid var(--hai-card-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent), transparent 55%),
    var(--hai-card-bg);
  box-shadow: var(--hai-card-inset), var(--hai-card-shadow);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.15rem;
}

.post-footer-title {
  font-size: 1.02rem;
  font-weight: 750;
  color: var(--vp-c-text-1);
  margin-bottom: 0.28rem;
}

.post-footer-desc {
  margin: 0;
  font-size: 0.87rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
  max-width: 520px;
}

.post-footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.footer-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.98rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--hai-card-border);
  background: var(--hai-card-solid);
  color: var(--vp-c-text-1);
  transition: transform 0.2s var(--hai-ease), border-color 0.2s ease, color 0.2s ease;
}

.footer-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.footer-btn.primary {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 52%, #06b6d4 100%);
  border-color: transparent;
  color: #fff;
}

.footer-btn.primary:hover {
  color: #fff;
  box-shadow: 0 8px 18px -4px rgba(37, 99, 235, 0.34);
}
</style>
