<script setup>
import { FolderKanban, Newspaper, PenLine } from 'lucide-vue-next'
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import EmptyState from '@/components/EmptyState.vue'
import { useBlogStore } from '@/stores/blog'

const blog = useBlogStore()

const recentPosts = computed(() => blog.adminPosts.slice(0, 4))

onMounted(() => {
  blog.fetchAdminData()
})
</script>

<template>
  <section class="admin-content">
    <div class="dashboard-grid">
      <article class="stat-card">
        <Newspaper :size="24" />
        <span>已发布</span>
        <strong>{{ blog.postStats.published }}</strong>
      </article>
      <article class="stat-card">
        <PenLine :size="24" />
        <span>草稿</span>
        <strong>{{ blog.postStats.draft }}</strong>
      </article>
      <article class="stat-card">
        <FolderKanban :size="24" />
        <span>分类</span>
        <strong>{{ blog.postStats.categories }}</strong>
      </article>
    </div>

    <div class="admin-section-head">
      <div>
        <p class="eyebrow">最近</p>
        <h2>最近文章</h2>
      </div>
      <RouterLink class="secondary-button" :to="{ name: 'admin-posts' }">管理文章</RouterLink>
    </div>

    <EmptyState v-if="!recentPosts.length && !blog.loading" title="还没有文章" description="去文章管理发布第一篇。" />

    <div v-else class="recent-list">
      <article v-for="post in recentPosts" :key="post.id" class="recent-item">
        <img :src="post.cover" :alt="post.title" />
        <div>
          <span class="status-badge" :class="post.status">{{ post.status === 'published' ? '已发布' : '草稿' }}</span>
          <h3>{{ post.title }}</h3>
          <p>{{ post.summary }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
