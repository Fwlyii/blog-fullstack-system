export default [
  {
    path: '/admin',
    component: () => import('@/views/admin/AdminLayout.vue'),
    meta: {
      requiresAuth: true,
      title: '后台管理'
    },
    children: [
      {
        path: '',
        redirect: {
          name: 'admin-dashboard'
        }
      },
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
        meta: {
          requiresAuth: true,
          title: '仪表盘'
        }
      },
      {
        path: 'posts',
        name: 'admin-posts',
        component: () => import('@/views/admin/PostManageView.vue'),
        meta: {
          requiresAuth: true,
          title: '文章管理'
        }
      },
      {
        path: 'categories',
        name: 'admin-categories',
        component: () => import('@/views/admin/CategoryManageView.vue'),
        meta: {
          requiresAuth: true,
          title: '分类管理'
        }
      }
    ]
  }
]
