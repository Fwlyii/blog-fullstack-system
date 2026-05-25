<script setup>
import { FolderKanban, Home, LayoutDashboard, LogOut, Menu, Newspaper, X } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'

import { useResponsive } from '@/composables/useResponsive'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const menuOpen = ref(false)
const { isMobile } = useResponsive()

function logout() {
  auth.logout()
  router.push('/')
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <main class="admin-shell">
    <aside class="admin-sidebar" :class="{ open: menuOpen }">
      <div class="admin-brand">
        <span class="brand-mark">BG</span>
        <div>
          <strong>课程博客</strong>
          <span>后台管理</span>
        </div>
      </div>

      <nav class="admin-menu">
        <RouterLink :to="{ name: 'admin-dashboard' }" @click="closeMenu">
          <LayoutDashboard :size="18" />
          仪表盘
        </RouterLink>
        <RouterLink :to="{ name: 'admin-posts' }" @click="closeMenu">
          <Newspaper :size="18" />
          文章管理
        </RouterLink>
        <RouterLink :to="{ name: 'admin-categories' }" @click="closeMenu">
          <FolderKanban :size="18" />
          分类管理
        </RouterLink>
      </nav>

      <div class="admin-sidebar__footer">
        <RouterLink class="admin-side-link" to="/">
          <Home :size="18" />
          前台首页
        </RouterLink>
        <button class="admin-side-link" type="button" @click="logout">
          <LogOut :size="18" />
          退出登录
        </button>
      </div>
    </aside>

    <div v-if="isMobile && menuOpen" class="admin-overlay" @click="closeMenu" />

    <section class="admin-main">
      <header class="admin-topbar">
        <button class="icon-button ghost mobile-only" type="button" title="打开菜单" @click="menuOpen = true">
          <Menu :size="21" />
        </button>
        <div>
          <p class="eyebrow">后台</p>
          <h1>博客后台</h1>
        </div>
        <button
          v-if="isMobile && menuOpen"
          class="icon-button ghost mobile-only"
          type="button"
          title="关闭菜单"
          @click="menuOpen = false"
        >
          <X :size="21" />
        </button>
      </header>

      <RouterView />
    </section>
  </main>
</template>
