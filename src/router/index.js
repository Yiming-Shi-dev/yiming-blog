import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { getPostBySlug } from '../utils/posts'

// 路由表：每一条就是「某个地址 -> 渲染哪个组件」
const router = createRouter({
  // history 模式，地址栏是 /article/1 这种干净形式
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/article/:slug',
      name: 'article',
      // 这里用 () => import(...) 是「懒加载」：只有真的进这个页面才下载它对应的代码
      component: () => import('../views/ArticleView.vue'),
    },
    {
      // 兜底路由，必须放最后：上面都没匹配上的地址都会进 404 页
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: '页面不存在' },
    },
  ],
  // 每次跳转都把页面滚回顶部
  scrollBehavior() {
    return { top: 0 }
  },
})

const SITE_NAME = '一鸣随笔'

// 每次路由切换完成后，顺手改浏览器标签页上的标题
router.afterEach((to) => {
  if (to.name === 'article') {
    const post = getPostBySlug(to.params.slug)
    document.title = post ? `${post.title} · ${SITE_NAME}` : `文章不存在 · ${SITE_NAME}`
    return
  }

  document.title = to.meta.title ? `${to.meta.title} · ${SITE_NAME}` : SITE_NAME
})

export default router
