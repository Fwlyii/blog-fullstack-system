<script setup>
import { ArrowUpRight, Clock3 } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

defineProps({
  post: {
    type: Object,
    required: true
  },
  category: {
    type: Object,
    default: null
  },
  featured: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <article class="article-card" :class="{ featured }">
    <RouterLink class="article-card__media" :to="{ name: 'post-detail', params: { slug: post.slug } }">
      <img :src="post.cover" :alt="post.title" loading="lazy" />
      <span v-if="category" class="article-card__category" :style="{ '--category-color': category.color }">
        {{ category.name }}
      </span>
    </RouterLink>

    <div class="article-card__body">
      <div class="article-card__meta">
        <span>{{ new Date(post.createdAt).toLocaleDateString('zh-CN') }}</span>
        <span class="meta-time"><Clock3 :size="15" /> {{ post.readingMinutes }} 分钟</span>
      </div>

      <RouterLink class="article-card__title" :to="{ name: 'post-detail', params: { slug: post.slug } }">
        {{ post.title }}
      </RouterLink>

      <p>{{ post.summary }}</p>

      <div class="article-card__footer">
        <div class="tag-list">
          <span v-for="tag in post.tags" :key="tag">#{{ tag }}</span>
        </div>
        <RouterLink
          class="icon-link"
          :to="{ name: 'post-detail', params: { slug: post.slug } }"
          title="阅读全文"
        >
          <ArrowUpRight :size="18" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>
