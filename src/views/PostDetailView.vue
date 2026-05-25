<script setup>
import { MdPreview } from 'md-editor-v3'
import { ArrowLeft, Clock3, Tag } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import EmptyState from '@/components/EmptyState.vue'
import TheHeader from '@/components/TheHeader.vue'
import { useBlogStore } from '@/stores/blog'

const route = useRoute()
const blog = useBlogStore()
const post = ref(null)
const loading = ref(true)
const error = ref('')

const category = computed(() => (post.value ? blog.categoryMap[post.value.categoryId] : null))

onMounted(async () => {
  loading.value = true
  error.value = ''

  try {
    if (!blog.categories.length) {
      await blog.fetchPublicData()
    }

    post.value = await blog.fetchPost(route.params.slug)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main class="public-page">
    <TheHeader />

    <section v-if="post" class="detail-hero" :style="{ '--detail-image': `url(${post.cover})` }">
      <div class="detail-hero__inner">
        <RouterLink class="back-link" to="/">
          <ArrowLeft :size="18" />
          返回列表
        </RouterLink>
        <div class="detail-meta">
          <span v-if="category" :style="{ '--category-color': category.color }">
            <Tag :size="16" />
            {{ category.name }}
          </span>
          <span>
            <Clock3 :size="16" />
            {{ post.readingMinutes }} 分钟阅读
          </span>
          <span>{{ new Date(post.createdAt).toLocaleDateString('zh-CN') }}</span>
        </div>
        <h1>{{ post.title }}</h1>
        <p>{{ post.summary }}</p>
      </div>
    </section>

    <section class="content-section detail-section">
      <p v-if="loading" class="soft-note">正在打开文章...</p>
      <EmptyState v-else-if="error" title="文章打开失败" :description="error" />
      <article v-else-if="post" class="markdown-shell">
        <MdPreview :model-value="post.content" editor-id="post-detail-preview" preview-theme="github" />
      </article>
    </section>
  </main>
</template>
