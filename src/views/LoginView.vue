<script setup>
import { LockKeyhole, LogIn, Mail } from 'lucide-vue-next'
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import TheHeader from '@/components/TheHeader.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const error = ref('')
const form = reactive({
  email: 'admin@course-blog.test',
  password: '123456'
})

async function submit() {
  error.value = ''

  try {
    await auth.login(form)
    router.push(route.query.redirect || { name: 'admin-dashboard' })
  } catch (err) {
    error.value = err.message
  }
}
</script>

<template>
  <main class="login-page">
    <TheHeader />

    <section class="login-layout">
      <div class="login-copy">
        <p class="eyebrow">后台</p>
        <h1>登录后管理博客内容。</h1>
        <p>这里主要演示后台权限、文章维护和分类维护。token 保存在本地，路由守卫会拦截未登录访问。</p>
      </div>

      <form class="login-panel" @submit.prevent="submit">
        <div>
          <p class="eyebrow">登录</p>
          <h2>后台登录</h2>
        </div>

        <label class="form-field">
          <span>邮箱</span>
          <span class="input-with-icon">
            <Mail :size="18" />
            <input v-model.trim="form.email" type="email" required placeholder="admin@course-blog.test" />
          </span>
        </label>

        <label class="form-field">
          <span>密码</span>
          <span class="input-with-icon">
            <LockKeyhole :size="18" />
            <input v-model="form.password" type="password" required placeholder="请输入密码" />
          </span>
        </label>

        <p v-if="error" class="form-error">{{ error }}</p>

        <button class="primary-button" type="submit" :disabled="auth.loading">
          <LogIn :size="18" />
          {{ auth.loading ? '登录中...' : '登录后台' }}
        </button>
      </form>
    </section>
  </main>
</template>
