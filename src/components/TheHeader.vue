<script setup>
import { LayoutDashboard, LogIn, LogOut, PenLine } from 'lucide-vue-next'
import { RouterLink, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <header class="site-header">
    <RouterLink class="brand" to="/">
      <span class="brand-mark">BG</span>
      <span>课程博客</span>
    </RouterLink>

    <nav class="site-nav">
      <RouterLink to="/" class="nav-link">
        <PenLine :size="17" />
        前台
      </RouterLink>
      <RouterLink v-if="auth.isAuthenticated" :to="{ name: 'admin-dashboard' }" class="nav-link">
        <LayoutDashboard :size="17" />
        后台
      </RouterLink>
      <RouterLink v-else :to="{ name: 'login' }" class="nav-link">
        <LogIn :size="17" />
        登录
      </RouterLink>
      <button v-if="auth.isAuthenticated" class="icon-button ghost" type="button" title="退出登录" @click="logout">
        <LogOut :size="18" />
      </button>
    </nav>
  </header>
</template>
