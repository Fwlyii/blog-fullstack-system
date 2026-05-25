import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const modules = import.meta.glob('./modules/*.js', {
  eager: true,
  import: 'default'
})

const routes = Object.values(modules)
  .flat()
  .concat([
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ])

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return {
      top: 0,
      behavior: 'smooth'
    }
  }
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth) {
    const valid = await auth.ensureSession()

    if (!valid) {
      return {
        name: 'login',
        query: {
          redirect: to.fullPath
        }
      }
    }
  }

  if (to.meta.guestOnly && auth.isAuthenticated) {
    return {
      name: 'admin-dashboard'
    }
  }

  return true
})

router.afterEach((to) => {
  document.title = `${to.meta.title || 'Blog'} · 课程博客`
})
