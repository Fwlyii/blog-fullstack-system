import { defineStore } from 'pinia'

import { categoriesApi } from '@/api/categories'
import { postsApi } from '@/api/posts'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    posts: [],
    adminPosts: [],
    categories: [],
    selectedCategory: 'all',
    searchKeyword: '',
    loading: false,
    saving: false,
    error: ''
  }),
  getters: {
    categoryMap: (state) =>
      state.categories.reduce((map, category) => {
        map[category.id] = category
        return map
      }, {}),
    filteredPosts(state) {
      const keyword = state.searchKeyword.trim().toLowerCase()

      return state.posts.filter((post) => {
        const inCategory = state.selectedCategory === 'all' || post.categoryId === state.selectedCategory
        const inSearch =
          !keyword ||
          [post.title, post.summary, post.content, ...(post.tags || [])].some((value) =>
            String(value).toLowerCase().includes(keyword)
          )

        return inCategory && inSearch
      })
    },
    featuredPost(state) {
      return state.posts[0] || null
    },
    postStats(state) {
      return {
        published: state.adminPosts.filter((post) => post.status === 'published').length,
        draft: state.adminPosts.filter((post) => post.status === 'draft').length,
        categories: state.categories.length
      }
    }
  },
  actions: {
    async fetchPublicData() {
      this.loading = true
      this.error = ''

      try {
        const [categories, posts] = await Promise.all([categoriesApi.list(), postsApi.list()])
        this.categories = categories
        this.posts = posts
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchAdminData() {
      this.loading = true
      this.error = ''

      try {
        const [categories, posts] = await Promise.all([categoriesApi.list(), postsApi.list({ status: 'all' })])
        this.categories = categories
        this.adminPosts = posts
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async fetchPost(slug) {
      return postsApi.detail(slug)
    },
    async savePost(payload) {
      this.saving = true

      try {
        const post = payload.id ? await postsApi.update(payload.id, payload) : await postsApi.create(payload)
        await this.fetchAdminData()
        await this.fetchPublicData()

        return post
      } finally {
        this.saving = false
      }
    },
    async deletePost(id) {
      await postsApi.remove(id)
      await this.fetchAdminData()
      await this.fetchPublicData()
    },
    async saveCategory(payload) {
      this.saving = true

      try {
        const category = payload.id
          ? await categoriesApi.update(payload.id, payload)
          : await categoriesApi.create(payload)

        await this.fetchAdminData()
        await this.fetchPublicData()

        return category
      } finally {
        this.saving = false
      }
    },
    async deleteCategory(id) {
      await categoriesApi.remove(id)
      await this.fetchAdminData()
      await this.fetchPublicData()
    },
    selectCategory(id) {
      this.selectedCategory = id
    },
    setSearchKeyword(keyword) {
      this.searchKeyword = keyword
    }
  }
})
