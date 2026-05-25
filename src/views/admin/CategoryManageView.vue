<script setup>
import { Edit3, Plus, Save, Trash2, X } from 'lucide-vue-next'
import { computed, onMounted, reactive, ref } from 'vue'

import EmptyState from '@/components/EmptyState.vue'
import { useBlogStore } from '@/stores/blog'

const blog = useBlogStore()
const error = ref('')
const notice = ref('')
const form = reactive({
  id: '',
  name: '',
  slug: '',
  color: '#2563eb',
  description: ''
})

const categoryCounts = computed(() =>
  blog.adminPosts.reduce((map, post) => {
    map[post.categoryId] = (map[post.categoryId] || 0) + 1
    return map
  }, {})
)

function resetForm() {
  form.id = ''
  form.name = ''
  form.slug = ''
  form.color = '#2563eb'
  form.description = ''
  error.value = ''
}

function editCategory(category) {
  form.id = category.id
  form.name = category.name
  form.slug = category.slug
  form.color = category.color
  form.description = category.description
  error.value = ''
}

async function submit() {
  error.value = ''
  notice.value = ''

  try {
    await blog.saveCategory({ ...form })
    notice.value = form.id ? '分类已更新' : '分类已新增'
    resetForm()
  } catch (err) {
    error.value = err.message
  }
}

async function deleteCategory(category) {
  if (!window.confirm(`确认删除分类「${category.name}」？`)) return

  error.value = ''
  notice.value = ''

  try {
    await blog.deleteCategory(category.id)
    notice.value = '分类已删除'
  } catch (err) {
    error.value = err.message
  }
}

onMounted(() => {
  blog.fetchAdminData()
})
</script>

<template>
  <section class="admin-content category-page">
    <div class="admin-section-head">
      <div>
        <p class="eyebrow">分类</p>
        <h2>分类管理</h2>
      </div>
    </div>

    <form class="category-form" @submit.prevent="submit">
      <div class="form-head">
        <div>
          <p class="eyebrow">{{ form.id ? '编辑中' : '新增' }}</p>
          <h3>{{ form.id ? '编辑分类' : '新增分类' }}</h3>
        </div>
        <button v-if="form.id" class="icon-button ghost" type="button" title="取消编辑" @click="resetForm">
          <X :size="19" />
        </button>
      </div>

      <label class="form-field">
        <span>分类名称</span>
        <input v-model.trim="form.name" required placeholder="例如：前端笔记" />
      </label>

      <label class="form-field">
        <span>Slug</span>
        <input v-model.trim="form.slug" placeholder="留空自动生成" />
      </label>

      <label class="form-field">
        <span>颜色</span>
        <input v-model="form.color" type="color" />
      </label>

      <label class="form-field">
        <span>描述</span>
        <textarea v-model.trim="form.description" rows="4" placeholder="写一句分类说明" />
      </label>

      <p v-if="error" class="form-error">{{ error }}</p>
      <p v-if="notice" class="form-success">{{ notice }}</p>

      <button class="primary-button" type="submit" :disabled="blog.saving">
        <Save v-if="form.id" :size="18" />
        <Plus v-else :size="18" />
        {{ blog.saving ? '保存中...' : form.id ? '保存分类' : '新增分类' }}
      </button>
    </form>

    <EmptyState v-if="!blog.categories.length && !blog.loading" title="还没有分类" description="先创建一个分类。" />

    <div class="category-grid">
      <article v-for="category in blog.categories" :key="category.id" class="category-card">
        <span class="category-card__color" :style="{ background: category.color }" />
        <div>
          <h3>{{ category.name }}</h3>
          <p>{{ category.description }}</p>
          <span class="soft-note">{{ categoryCounts[category.id] || 0 }} 篇文章</span>
        </div>
        <div class="row-actions">
          <button class="icon-button" type="button" title="编辑分类" @click="editCategory(category)">
            <Edit3 :size="18" />
          </button>
          <button class="icon-button danger" type="button" title="删除分类" @click="deleteCategory(category)">
            <Trash2 :size="18" />
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
