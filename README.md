# 课程博客前后台系统

这是第 15 题“博客前台 + 后台系统”的实现。我把它做成一个前后台在同一个 Vite 项目里的小型博客：前台负责浏览和搜索文章，后台负责维护文章和分类。

项目没有接真实数据库，主要是为了方便作业演示，所以用 Axios adapter 模拟接口，再把数据存在浏览器 `localStorage` 里。这样登录、文章新增、编辑、删除这些流程都能跑通，也能比较清楚地看到前端各层是怎么配合的。

## 运行

```bash
npm install
npm run dev
```

测试账号：

```txt
邮箱：admin@course-blog.test
密码：123456
```

## 脚本

```bash
npm run dev       # 本地开发
npm run build     # 生产构建
npm run preview   # 预览构建产物
npm run test      # Vitest 单元测试
npm run check     # 测试 + 构建
```

## 我做的功能

- 前台首页：文章列表、分类筛选、关键词搜索。
- 文章详情：使用 Markdown 预览组件渲染正文。
- 后台登录：登录成功后保存 token，进入后台前会通过路由守卫判断登录状态。
- 文章管理：可以新增、编辑、删除文章，正文使用 `md-editor-v3`。
- 分类管理：可以新增、编辑、删除分类，分类下有文章时不允许直接删除。
- 响应式：PC 端是左右布局，移动端后台侧边栏会收起。

## 我的实现思路

- 路由拆成 `public.js` 和 `admin.js`，后台页面统一加 `requiresAuth`，这样权限判断集中在路由守卫里。
- Pinia 分成 `auth` 和 `blog` 两个 store，登录状态和博客数据分开维护，页面里不会到处直接操作 storage。
- Axios 单独封装在 `src/api/http.js`，请求拦截器负责带 token，响应拦截器负责统一处理错误。
- mock 接口写在 `src/api/mockAdapter.js`，它模拟了登录、文章 CRUD、分类 CRUD。这样代码结构接近真实前后端分离项目，之后要换真实后端时主要改 API 层。
- 首页搜索用了 VueUse 的 `refDebounced`，避免每输入一个字就立刻筛选；URL 参数用了 `useUrlSearchParams`，刷新后还能保留搜索条件。

## 加分项完成情况

- VueUse：首页使用 `refDebounced` 和 `useUrlSearchParams`，后台响应式菜单使用 `useBreakpoints`。
- 模块懒加载：路由组件都使用 `component: () => import(...)`，路由模块用 `import.meta.glob` 收集；后台文章表单也用 `defineAsyncComponent` 延迟加载。
- Vitest：已写工具函数测试，覆盖 Markdown 摘要、JWT、slug 生成和登录缓存。
- Vercel/Netlify：已提供 `vercel.json` 和 `netlify.toml`，构建命令是 `npm run build`，输出目录是 `dist`。

## 在线预览部署

本地地址 `http://localhost:5174/` 只能自己电脑访问，提交在线预览需要部署到公网。

Vercel 配置：

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Netlify 配置：

```txt
Build command: npm run build
Publish directory: dist
```

部署成功后，把平台生成的 `https://...vercel.app` 或 `https://...netlify.app` 链接作为在线预览链接提交。

## 不足和后续改进

- 现在的 JWT 是前端模拟的，不能当作真实安全方案，只用于展示登录流程。
- 数据保存在本地浏览器，换浏览器或清空缓存后会恢复初始数据。
- 后台文章表单还可以继续拆小组件，比如把封面、基础信息和 Markdown 编辑器拆开。
- 单元测试目前主要覆盖工具函数，后面可以继续补路由守卫和 store 的测试。
