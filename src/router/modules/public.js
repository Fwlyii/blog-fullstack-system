export default [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: '博客首页'
    }
  },
  {
    path: '/post/:slug',
    name: 'post-detail',
    component: () => import('@/views/PostDetailView.vue'),
    props: true,
    meta: {
      title: '文章详情'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: {
      title: '后台登录',
      guestOnly: true
    }
  }
]
