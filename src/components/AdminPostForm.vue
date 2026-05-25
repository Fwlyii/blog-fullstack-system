<script setup>
import { MdEditor } from 'md-editor-v3'
import { Image, Save, X } from 'lucide-vue-next'
import { computed, reactive, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: null
  },
  categories: {
    type: Array,
    default: () => []
  },
  saving: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['save', 'cancel'])

const fallbackCover =
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=82'

const form = reactive({
  id: '',
  title: '',
  slug: '',
  categoryId: '',
  status: 'published',
  cover: fallbackCover,
  tags: '',
  summary: '',
  content: '# 新文章\n\n在这里写下你的 Markdown 内容。'
})

const coverPreview = computed(() => form.cover || fallbackCover)

function hydrate(value) {
  form.id = value?.id || ''
  form.title = value?.title || ''
  form.slug = value?.slug || ''
  form.categoryId = value?.categoryId || props.categories[0]?.id || ''
  form.status = value?.status || 'published'
  form.cover = value?.cover || fallbackCover
  form.tags = Array.isArray(value?.tags) ? value.tags.join(', ') : ''
  form.summary = value?.summary || ''
  form.content = value?.content || '# 新文章\n\n在这里写下你的 Markdown 内容。'
}

watch(
  () => [props.modelValue, props.categories],
  () => hydrate(props.modelValue),
  {
    immediate: true,
    deep: true
  }
)

function submit() {
  emit('save', {
    ...form,
    tags: form.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  })
}
</script>

<template>
  <form class="post-form" @submit.prevent="submit">
    <div class="form-head">
      <div>
        <p class="eyebrow">{{ form.id ? '编辑中' : '新增' }}</p>
        <h2>{{ form.id ? '编辑文章' : '发布文章' }}</h2>
      </div>
      <button class="icon-button ghost" type="button" title="关闭表单" @click="$emit('cancel')">
        <X :size="20" />
      </button>
    </div>

    <div class="form-grid">
      <label class="form-field">
        <span>标题</span>
        <input v-model.trim="form.title" required placeholder="输入文章标题" />
      </label>

      <label class="form-field">
        <span>Slug</span>
        <input v-model.trim="form.slug" placeholder="留空会自动生成" />
      </label>

      <label class="form-field">
        <span>分类</span>
        <select v-model="form.categoryId" required>
          <option disabled value="">请选择分类</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </label>

      <label class="form-field">
        <span>状态</span>
        <select v-model="form.status">
          <option value="published">发布</option>
          <option value="draft">草稿</option>
        </select>
      </label>
    </div>

    <label class="form-field">
      <span>封面图</span>
      <span class="input-with-icon">
        <Image :size="18" />
        <input v-model.trim="form.cover" placeholder="图片 URL" />
      </span>
    </label>

    <img class="cover-preview" :src="coverPreview" alt="文章封面预览" />

    <label class="form-field">
      <span>标签</span>
      <input v-model.trim="form.tags" placeholder="用英文逗号分隔，例如 Vue, Pinia, Axios" />
    </label>

    <label class="form-field">
      <span>摘要</span>
      <textarea v-model.trim="form.summary" rows="3" placeholder="留空会根据正文自动生成" />
    </label>

    <div class="editor-field">
      <span>Markdown 正文</span>
      <MdEditor v-model="form.content" editor-id="post-editor" preview-theme="github" code-theme="atom" />
    </div>

    <div class="form-actions">
      <button class="secondary-button" type="button" @click="$emit('cancel')">取消</button>
      <button class="primary-button" type="submit" :disabled="saving">
        <Save :size="18" />
        {{ saving ? '保存中...' : '保存文章' }}
      </button>
    </div>
  </form>
</template>
