<script setup>
import { Edit3, Plus, Search, Trash2 } from 'lucide-vue-next'
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'

import EmptyState from '@/components/EmptyState.vue'
import { useBlogStore } from '@/stores/blog'

const blog = useBlogStore()
const AdminPostForm = defineAsyncComponent(() => import('@/components/AdminPostForm.vue'))
const editingPost = ref(null)
const formOpen = ref(false)
const keyword = ref('')
const status = ref('all')
const error = ref('')
const notice = ref('')

const posts = computed(() => {
  const q = keyword.value.trim().toLowerCase()

  return blog.adminPosts.filter((post) => {
    const matchStatus = status.value === 'all' || post.status === status.value
    const matchKeyword =
      !q ||
      [post.title, post.summary, post.content, ...(post.tags || [])].some((value) =>
        String(value).toLowerCase().includes(q)
      )

    return matchStatus && matchKeyword
  })
})

function openCreate() {
  editingPost.value = null
  formOpen.value = true
  error.value = ''
}

function openEdit(post) {
  editingPost.value = post
  formOpen.value = true
  error.value = ''
}

async function savePost(payload) {
  error.value = ''
  notice.value = ''

  try {
    await blog.savePost(payload)
    notice.value = payload.id ? '文章已更新' : '文章已发布'
    formOpen.value = false
  } catch (err) {
    error.value = err.message
  }
}

async function deletePost(post) {
  if (!window.confirm(`确认删除《${post.title}》？`)) return

  error.value = ''
  notice.value = ''

  try {
    await blog.deletePost(post.id)
    notice.value = '文章已删除'
  } catch (err) {
    error.value = err.message
  }
}

onMounted(() => {
  blog.fetchAdminData()
})
</script>

<template>
  <section class="admin-content">
    <div class="admin-section-head">
      <div>
        <p class="eyebrow">文章</p>
        <h2>文章管理</h2>
      </div>
      <button class="primary-button" type="button" @click="openCreate">
        <Plus :size="18" />
        新建文章
      </button>
    </div>

    <div class="toolbar">
      <label class="search-field compact">
        <Search :size="18" />
        <input v-model="keyword" type="search" placeholder="搜索标题、内容或标签" />
      </label>
      <select v-model="status" class="select-control">
        <option value="all">全部状态</option>
        <option value="published">已发布</option>
        <option value="draft">草稿</option>
      </select>
    </div>

    <p v-if="error" class="form-error">{{ error }}</p>
    <p v-if="notice" class="form-success">{{ notice }}</p>

    <AdminPostForm
      v-if="formOpen"
      :model-value="editingPost"
      :categories="blog.categories"
      :saving="blog.saving"
      @save="savePost"
      @cancel="formOpen = false"
    />

    <EmptyState v-if="!formOpen && !posts.length && !blog.loading" title="没有文章" description="点击新建文章开始发布。" />

    <div v-if="!formOpen && posts.length" class="admin-table">
      <article v-for="post in posts" :key="post.id" class="post-row">
        <img :src="post.cover" :alt="post.title" />
        <div class="post-row__main">
          <div class="row-title-line">
            <h3>{{ post.title }}</h3>
            <span class="status-badge" :class="post.status">{{ post.status === 'published' ? '已发布' : '草稿' }}</span>
          </div>
          <p>{{ post.summary }}</p>
          <div class="row-meta">
            <span>{{ blog.categoryMap[post.categoryId]?.name || '未分类' }}</span>
            <span>{{ new Date(post.updatedAt).toLocaleDateString('zh-CN') }}</span>
            <span>{{ post.readingMinutes }} 分钟</span>
          </div>
        </div>
        <div class="row-actions">
          <button class="icon-button" type="button" title="编辑文章" @click="openEdit(post)">
            <Edit3 :size="18" />
          </button>
          <button class="icon-button danger" type="button" title="删除文章" @click="deletePost(post)">
            <Trash2 :size="18" />
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
