<script setup>
import { refDebounced, useUrlSearchParams } from '@vueuse/core'
import { Search } from 'lucide-vue-next'
import { computed, onMounted, ref, watch } from 'vue'

import ArticleCard from '@/components/ArticleCard.vue'
import CategoryPill from '@/components/CategoryPill.vue'
import EmptyState from '@/components/EmptyState.vue'
import TheHeader from '@/components/TheHeader.vue'
import { useBlogStore } from '@/stores/blog'

const blog = useBlogStore()
const params = useUrlSearchParams('history')
const searchInput = ref(params.q || '')
const debouncedSearch = refDebounced(searchInput, 220)

const allCategory = {
  id: 'all',
  name: '全部文章',
  color: '#111827'
}

const categories = computed(() => [allCategory, ...blog.categories])
const visiblePosts = computed(() => blog.filteredPosts)
const featuredPost = computed(() => visiblePosts.value[0] || blog.featuredPost)
const regularPosts = computed(() => visiblePosts.value.filter((post) => post.id !== featuredPost.value?.id))

watch(debouncedSearch, (value) => {
  blog.setSearchKeyword(value)
  params.q = value || undefined
})

function selectCategory(id) {
  blog.selectCategory(id)
  params.category = id === 'all' ? undefined : id
}

onMounted(async () => {
  await blog.fetchPublicData()
  blog.setSearchKeyword(searchInput.value)

  if (params.category && blog.categories.some((category) => category.id === params.category)) {
    blog.selectCategory(params.category)
  }
})
</script>

<template>
  <main class="public-page">
    <TheHeader />

    <section class="home-hero" :style="{ '--hero-image': `url(${featuredPost?.cover || ''})` }">
      <div class="home-hero__inner">
        <p class="eyebrow">课程作业</p>
        <h1>一个用于课程作业演示的博客系统。</h1>
        <p class="hero-copy">
          前台主要完成文章浏览、分类筛选和搜索；后台用来维护文章和分类，方便展示完整流程。
        </p>

        <div class="hero-tools">
          <label class="search-field">
            <Search :size="20" />
            <input v-model="searchInput" type="search" placeholder="搜索文章、摘要或标签" />
          </label>

          <div class="category-strip" aria-label="文章分类">
            <CategoryPill
              v-for="category in categories"
              :key="category.id"
              :category="category"
              :active="blog.selectedCategory === category.id"
              @click="selectCategory(category.id)"
            />
          </div>
        </div>

        <div class="hero-stats">
          <span>{{ blog.posts.length }} 篇文章</span>
          <span>{{ blog.categories.length }} 个分类</span>
          <span>{{ visiblePosts.length }} 条匹配</span>
        </div>
      </div>
    </section>

    <section class="content-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">文章列表</p>
          <h2>最新内容</h2>
        </div>
        <span v-if="blog.loading" class="soft-note">正在加载...</span>
      </div>

      <EmptyState
        v-if="!blog.loading && !visiblePosts.length"
        title="没有找到匹配文章"
        description="试试切换分类，或缩短搜索关键词。"
      />

      <div v-else class="article-layout">
        <ArticleCard
          v-if="featuredPost"
          :post="featuredPost"
          :category="blog.categoryMap[featuredPost.categoryId]"
          featured
        />

        <div class="article-grid">
          <ArticleCard
            v-for="post in regularPosts"
            :key="post.id"
            :post="post"
            :category="blog.categoryMap[post.categoryId]"
          />
        </div>
      </div>
    </section>
  </main>
</template>
