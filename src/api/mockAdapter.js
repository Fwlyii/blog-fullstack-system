import { AxiosError } from 'axios'

import { createExcerpt, estimateReadingMinutes } from '@/utils/markdown'
import { createMockJwt, decodeMockJwt, isTokenExpired } from '@/utils/jwt'
import { ensureUniqueSlug, slugify } from '@/utils/slug'
import { readJson, writeJson } from '@/utils/storage'

const DB_KEY = 'course-blog.db.v1'

const heroCover =
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=82'

function createSeedDb() {
  const now = new Date().toISOString()

  return {
    users: [
      {
        id: 'u_admin',
        name: '课程博客管理员',
        email: 'admin@course-blog.test',
        password: '123456',
        role: 'admin',
        avatar:
          'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=300&q=80'
      }
    ],
    categories: [
      {
        id: 'cat_design',
        name: '课程记录',
        slug: 'course-notes',
        color: '#2563eb',
        description: '记录这个作业里做了哪些功能和为什么这样做。'
      },
      {
        id: 'cat_frontend',
        name: '前端笔记',
        slug: 'frontend-engineering',
        color: '#059669',
        description: '整理 Vue、Pinia、Router 和 Axios 相关实现。'
      },
      {
        id: 'cat_life',
        name: '问题复盘',
        slug: 'debug-notes',
        color: '#f97316',
        description: '记录开发过程中遇到的问题和解决办法。'
      }
    ],
    posts: [
      {
        id: 'post_01',
        title: '博客首页我主要做了哪些功能',
        slug: 'homepage-functions-note',
        categoryId: 'cat_design',
        authorId: 'u_admin',
        status: 'published',
        cover: heroCover,
        tags: ['首页', '搜索', '分类'],
        summary: '这篇文章记录首页的文章列表、分类筛选和搜索是怎么组织的。',
        content: `# 博客首页我主要做了哪些功能

首页是用户进入博客后第一个看到的页面，所以我先把最基础的浏览流程做出来：能看到文章列表，能按分类筛选，也能输入关键词搜索。

## 列表

文章卡片里放了封面、标题、摘要、分类、标签和阅读时间。这样信息比较完整，也方便测试数据是否正常显示。

## 分类和搜索

分类按钮会修改 Pinia 里的 selectedCategory，搜索框会修改 searchKeyword。两个条件一起生效，逻辑放在 store 的 getter 里。

## 为什么把搜索条件放到 URL

我用了 VueUse 的 useUrlSearchParams，把搜索词和分类同步到地址栏。刷新页面后条件还在，演示时也比较方便。`,
        readingMinutes: 2,
        createdAt: '2026-03-18T08:00:00.000Z',
        updatedAt: now
      },
      {
        id: 'post_02',
        title: 'Pinia 我是怎么拆状态的',
        slug: 'pinia-state-layering',
        categoryId: 'cat_frontend',
        authorId: 'u_admin',
        status: 'published',
        cover:
          'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=82',
        tags: ['Pinia', 'Vue', '状态管理'],
        summary: '登录状态和博客数据分开管理，页面组件会更容易看懂。',
        content: `# Pinia 我是怎么拆状态的

一开始我想把所有数据都放进一个 store，后来发现登录状态和博客数据混在一起会比较乱，所以最后拆成了 auth 和 blog 两个 store。

## auth store

auth 只负责 token、用户信息、登录和退出。后台路由进入前会调用 ensureSession，判断当前 token 是否还有效。

## blog store

blog 负责文章和分类的加载、保存、删除，也提供 categoryMap、filteredPosts 这些 getter。页面只拿 getter 渲染，不直接写筛选逻辑。

## 这样拆的好处

后面如果把 mock 接口换成真实接口，页面改动会少一些，主要还是改 api 文件和 store 的调用。`,
        readingMinutes: 2,
        createdAt: '2026-04-02T10:30:00.000Z',
        updatedAt: now
      },
      {
        id: 'post_03',
        title: '为什么先用 localStorage 模拟后端',
        slug: 'why-localstorage-mock-api',
        categoryId: 'cat_life',
        authorId: 'u_admin',
        status: 'published',
        cover:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82',
        tags: ['Mock', 'Axios', 'localStorage'],
        summary: '为了让项目不用真实服务器也能演示增删改查，我把接口数据暂时放在 localStorage 里。',
        content: `# 为什么先用 localStorage 模拟后端

这次题目主要看前端综合能力，所以我没有再单独写 Node 后端，而是用 Axios adapter 模拟接口。

## 好处

页面仍然是通过 api 层请求数据，不是直接在组件里读写 localStorage。这样代码结构更接近真实项目。

## 限制

这种方式不能多人共享数据，也没有真正的数据库和服务器校验，只适合作业演示。

## 后续

如果继续完善，可以把 mockAdapter 替换成后端接口，前端页面基本不用重写。`,
        readingMinutes: 2,
        createdAt: '2026-04-20T14:20:00.000Z',
        updatedAt: now
      },
      {
        id: 'post_04',
        title: 'Axios 拦截器应该放在哪里',
        slug: 'axios-interceptor-placement',
        categoryId: 'cat_frontend',
        authorId: 'u_admin',
        status: 'draft',
        cover:
          'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82',
        tags: ['Axios', 'API', 'JWT'],
        summary: '我把 token 注入和错误处理放到 http 层，页面里就不用重复判断状态码。',
        content: `# Axios 拦截器应该放在哪里

请求拦截器负责补充 token，响应拦截器负责统一解包和错误处理。这样页面只需要写正常的数据逻辑。

登录过期时会清掉本地 token，并通过一个自定义事件通知 App 跳回登录页。`,
        readingMinutes: 1,
        createdAt: '2026-05-08T09:15:00.000Z',
        updatedAt: now
      }
    ]
  }
}

function getDb() {
  const db = readJson(DB_KEY, null)

  if (db) return db

  const seed = createSeedDb()
  writeJson(DB_KEY, seed)

  return seed
}

function saveDb(db) {
  writeJson(DB_KEY, db)
}

function ok(config, data, status = 200) {
  return {
    data: {
      code: 0,
      data,
      message: 'ok'
    },
    status,
    statusText: 'OK',
    headers: {},
    config,
    request: null
  }
}

function fail(config, status, message) {
  const response = {
    data: {
      code: status,
      data: null,
      message
    },
    status,
    statusText: message,
    headers: {},
    config,
    request: null
  }

  throw new AxiosError(message, String(status), config, null, response)
}

function wait(ms = 220) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function getHeader(headers, key) {
  if (!headers) return ''
  if (typeof headers.get === 'function') return headers.get(key)

  const match = Object.keys(headers).find((name) => name.toLowerCase() === key.toLowerCase())

  return match ? headers[match] : ''
}

function parsePayload(data) {
  if (!data) return {}
  if (typeof data === 'string') return JSON.parse(data)

  return data
}

function createUrl(config) {
  const base = (config.baseURL || '').replace(/\/$/g, '')
  const path = String(config.url || '').replace(/^\//g, '')
  const url = new URL(`${base}/${path}`, 'https://course-blog.local')

  Object.entries(config.params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  return url
}

function normalizePath(pathname) {
  return pathname.replace(/^\/api/, '') || '/'
}

function requireUser(config, db) {
  const auth = getHeader(config.headers, 'Authorization')
  const token = auth.replace(/^Bearer\s+/i, '')

  if (!token || isTokenExpired(token)) {
    fail(config, 401, '登录已过期，请重新登录')
  }

  const payload = decodeMockJwt(token)
  const user = db.users.find((item) => item.id === payload?.sub)

  if (!user) {
    fail(config, 401, '账号不存在或登录状态异常')
  }

  return user
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar
  }
}

function normalizePost(payload, db, current = null) {
  const title = payload.title?.trim()

  if (!title) {
    throw new Error('文章标题不能为空')
  }

  if (!db.categories.some((category) => category.id === payload.categoryId)) {
    throw new Error('请选择有效分类')
  }

  const baseSlug = slugify(payload.slug || title)
  const slug = ensureUniqueSlug(baseSlug, db.posts, current?.id)
  const content = payload.content?.trim() || ''
  const summary = payload.summary?.trim() || createExcerpt(content)

  return {
    ...current,
    title,
    slug,
    categoryId: payload.categoryId,
    status: payload.status === 'draft' ? 'draft' : 'published',
    cover: payload.cover?.trim() || heroCover,
    tags: Array.isArray(payload.tags)
      ? payload.tags.map((tag) => String(tag).trim()).filter(Boolean)
      : String(payload.tags || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
    summary,
    content,
    readingMinutes: estimateReadingMinutes(content),
    updatedAt: new Date().toISOString()
  }
}

function normalizeCategory(payload, db, current = null) {
  const name = payload.name?.trim()

  if (!name) {
    throw new Error('分类名称不能为空')
  }

  const baseSlug = slugify(payload.slug || name)
  const slug = ensureUniqueSlug(baseSlug, db.categories, current?.id)

  return {
    ...current,
    name,
    slug,
    color: payload.color || '#2563eb',
    description: payload.description?.trim() || '这个分类还没有描述。'
  }
}

function listPosts(db, searchParams, includeDrafts) {
  const keyword = searchParams.get('q')?.trim().toLowerCase()
  const category = searchParams.get('category')
  const status = searchParams.get('status')

  return db.posts
    .filter((post) => {
      if (!includeDrafts && post.status !== 'published') return false
      if (includeDrafts && status && status !== 'all' && post.status !== status) return false
      if (category && category !== 'all' && post.categoryId !== category) return false
      if (!keyword) return true

      return [post.title, post.summary, post.content, ...(post.tags || [])].some((value) =>
        String(value).toLowerCase().includes(keyword)
      )
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

function findPost(db, slugOrId) {
  const value = decodeURIComponent(slugOrId)

  return db.posts.find((post) => post.id === value || post.slug === value)
}

export async function mockAdapter(config) {
  await wait()

  const db = getDb()
  const method = (config.method || 'get').toLowerCase()
  const url = createUrl(config)
  const path = normalizePath(url.pathname)
  const segments = path.split('/').filter(Boolean)
  const payload = parsePayload(config.data)

  try {
    if (method === 'post' && path === '/auth/login') {
      const user = db.users.find(
        (item) => item.email === payload.email?.trim() && item.password === payload.password
      )

      if (!user) fail(config, 401, '邮箱或密码不正确')

      const token = createMockJwt({
        sub: user.id,
        email: user.email,
        role: user.role
      })

      return ok(config, {
        token,
        user: publicUser(user)
      })
    }

    if (method === 'get' && path === '/auth/me') {
      const user = requireUser(config, db)

      return ok(config, publicUser(user))
    }

    if (method === 'get' && path === '/categories') {
      return ok(config, db.categories)
    }

    if (method === 'post' && path === '/categories') {
      requireUser(config, db)

      const category = {
        id: `cat_${Date.now()}`,
        ...normalizeCategory(payload, db)
      }

      db.categories.unshift(category)
      saveDb(db)

      return ok(config, category, 201)
    }

    if (segments[0] === 'categories' && segments[1]) {
      requireUser(config, db)

      const category = db.categories.find((item) => item.id === segments[1])

      if (!category) fail(config, 404, '分类不存在')

      if (method === 'put') {
        const nextCategory = normalizeCategory(payload, db, category)
        Object.assign(category, nextCategory)
        saveDb(db)

        return ok(config, category)
      }

      if (method === 'delete') {
        const hasPosts = db.posts.some((post) => post.categoryId === category.id)

        if (hasPosts) fail(config, 409, '该分类下还有文章，暂不能删除')

        db.categories = db.categories.filter((item) => item.id !== category.id)
        saveDb(db)

        return ok(config, category)
      }
    }

    if (method === 'get' && path === '/posts') {
      const includeDrafts = url.searchParams.get('status') === 'all' || url.searchParams.get('status') === 'draft'

      if (includeDrafts) requireUser(config, db)

      return ok(config, listPosts(db, url.searchParams, includeDrafts))
    }

    if (method === 'post' && path === '/posts') {
      const user = requireUser(config, db)
      const post = {
        id: `post_${Date.now()}`,
        authorId: user.id,
        createdAt: new Date().toISOString(),
        ...normalizePost(payload, db)
      }

      db.posts.unshift(post)
      saveDb(db)

      return ok(config, post, 201)
    }

    if (segments[0] === 'posts' && segments[1]) {
      const post = findPost(db, segments[1])

      if (!post) fail(config, 404, '文章不存在')

      if (method === 'get') {
        if (post.status !== 'published') requireUser(config, db)

        return ok(config, post)
      }

      requireUser(config, db)

      if (method === 'put') {
        const nextPost = normalizePost(payload, db, post)
        Object.assign(post, nextPost)
        saveDb(db)

        return ok(config, post)
      }

      if (method === 'delete') {
        db.posts = db.posts.filter((item) => item.id !== post.id)
        saveDb(db)

        return ok(config, post)
      }
    }
  } catch (error) {
    if (error.isAxiosError) throw error

    fail(config, 422, error.message || '请求参数错误')
  }

  fail(config, 404, '接口不存在')
}
