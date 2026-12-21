<script setup>
// 文章详情页：取 slug → 找文章 → 渲染正文 + 目录 + 上下篇
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getPostBySlug, getPostNeighbors, renderPost } from '../utils/posts'

const route = useRoute()

const post = computed(() => getPostBySlug(route.params.slug))
// renderPost 同时返回处理过 id 的 html 和目录数据
const rendered = computed(() =>
  post.value ? renderPost(post.value.content) : { html: '', toc: [] },
)
const neighbors = computed(() => getPostNeighbors(route.params.slug))
</script>

<template>
  <article v-if="post">
    <h1 class="article-title">{{ post.title }}</h1>
    <p class="article-meta">
      <time :datetime="post.date">{{ post.date }}</time>
    </p>

    <!-- 目录：用原生 details/summary 做的折叠块，不需要一行 JS -->
    <details v-if="rendered.toc.length > 1" class="toc" open>
      <summary class="toc-title">目录</summary>
      <ul class="toc-list">
        <li
          v-for="item in rendered.toc"
          :key="item.id"
          :class="['toc-item', `toc-level-${item.level}`]"
        >
          <a :href="`#${item.id}`">{{ item.text }}</a>
        </li>
      </ul>
    </details>

    <!-- v-html：把 Markdown 转出来的 HTML 字符串插进页面
         正文的排版样式统一写在 src/styles/main.css 的 .markdown-body 里 -->
    <div class="markdown-body" v-html="rendered.html"></div>

    <!-- 上下篇导航 -->
    <nav v-if="neighbors.prev || neighbors.next" class="post-nav">
      <RouterLink
        v-if="neighbors.prev"
        class="post-nav-item"
        :to="`/article/${neighbors.prev.slug}`"
      >
        <span class="post-nav-label">← 上一篇</span>
        <span class="post-nav-title">{{ neighbors.prev.title }}</span>
      </RouterLink>
      <RouterLink
        v-if="neighbors.next"
        class="post-nav-item post-nav-next"
        :to="`/article/${neighbors.next.slug}`"
      >
        <span class="post-nav-label">下一篇 →</span>
        <span class="post-nav-title">{{ neighbors.next.title }}</span>
      </RouterLink>
    </nav>

    <p class="back"><RouterLink to="/">← 返回文章列表</RouterLink></p>
  </article>

  <div v-else>
    <h1 class="article-title">文章不存在</h1>
    <p class="empty">没有找到地址为 <code>{{ route.params.slug }}</code> 的文章。</p>
    <p><RouterLink to="/">← 回到首页</RouterLink></p>
  </div>
</template>

<style scoped>
.article-title {
  font-size: 30px;
  margin-bottom: 10px;
}

.article-meta {
  margin: 0 0 28px;
  padding-bottom: 20px;
  font-size: 13px;
  color: var(--text-muted);
  letter-spacing: 0.3px;
  border-bottom: 1px solid var(--border);
}

/* 目录 */
.toc {
  margin: 0 0 28px;
  padding: 12px 18px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--code-bg);
  font-size: 15px;
}

.toc-title {
  cursor: pointer;
  font-weight: 600;
  color: var(--text-muted);
}

.toc-list {
  margin: 10px 0 0;
  padding-left: 18px;
  list-style: none;
}

.toc-item {
  margin: 6px 0;
}

.toc-level-3 {
  padding-left: 18px;
  font-size: 14px;
  color: var(--text-muted);
}

/* 上下篇 */
.post-nav {
  display: flex;
  gap: 16px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.post-nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  color: var(--text);
}

.post-nav-next {
  text-align: right;
}

.post-nav-label {
  font-size: 12px;
  color: var(--text-muted);
}

.post-nav-title {
  font-size: 15px;
}

.back {
  margin-top: 32px;
  font-size: 15px;
}

.empty {
  color: var(--text-muted);
}

@media (max-width: 640px) {
  .article-title {
    font-size: 24px;
  }

  .post-nav {
    flex-direction: column;
  }

  .post-nav-next {
    text-align: left;
  }
}
</style>
