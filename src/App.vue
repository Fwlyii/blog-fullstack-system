<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

function handleAuthExpired() {
  auth.logout()

  if (route.meta.requiresAuth) {
    router.push({
      name: 'login',
      query: {
        redirect: route.fullPath
      }
    })
  }
}

onMounted(() => {
  window.addEventListener('course-blog:auth-expired', handleAuthExpired)
})

onUnmounted(() => {
  window.removeEventListener('course-blog:auth-expired', handleAuthExpired)
})
</script>

<template>
  <RouterView />
</template>
