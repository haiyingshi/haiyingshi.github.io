<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import PostHeader from './components/PostHeader.vue'
import PostFooter from './components/PostFooter.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-before>
      <PostHeader />
    </template>
    <template #doc-after>
      <PostFooter />
    </template>
  </Layout>
</template>
