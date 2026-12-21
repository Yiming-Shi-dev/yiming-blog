<script setup>
// 首页：把 src/content 下的 Markdown 全部变成一个列表
import { RouterLink } from 'vue-router'
import { getAllPosts } from '../utils/posts'

// 这里不用 ref，因为文章列表在运行期不会变；加篇新文章 = 多一个 md 文件，Vite 会热更新
const posts = getAllPosts()
</script>

<template>
  <h1 class="page-title">文章</h1>

  <p v-if="posts.length === 0" class="empty">还没有文章，去 src/content 里新建一个 .md 试试。</p>

  <ul class="post-list">
    <li v-for="post in posts" :key="post.slug" class="post-item">
      <RouterLink class="post-title" :to="`/article/${post.slug}`">{{ post.title }}</RouterLink>
      <p class="post-meta">
        <time :datetime="post.date">{{ post.date }}</time>
      </p>
      <p class="post-summary">{{ post.summary }}</p>
    </li>
  </ul>
</template>

<style scoped>
.page-title {
  font-size: 26px;
  margin-bottom: 8px;
}

.empty {
  color: var(--text-muted);
}

.post-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.post-item {
  padding: 24px 0;
  border-bottom: 1px solid var(--border);
  transition: transform 0.15s ease;
}

/* 鼠标移上去整条轻微左移，给一点反馈，不花哨 */
.post-item:hover {
  transform: translateX(3px);
}

.post-title {
  font-family: Georgia, 'Times New Roman', 'Songti SC', 'SimSun', serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
}

.post-title:hover {
  color: var(--accent);
}

.post-meta {
  margin: 6px 0;
  font-size: 13px;
  color: var(--text-muted);
  letter-spacing: 0.3px;
}

.post-summary {
  margin: 0;
  color: var(--text-muted);
}
</style>
