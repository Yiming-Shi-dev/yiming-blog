<script setup>
// 首页：文章列表 + 标签筛选 + 关键词搜索
// 筛选条件会同步到地址栏（/?tag=xx&q=xx），刷新或分享链接后状态不丢
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { getAllPosts, getAllTags } from '../utils/posts'

const posts = getAllPosts()
const tags = getAllTags()

const route = useRoute()
const router = useRouter()

// 初始值从地址里读
const keyword = ref(typeof route.query.q === 'string' ? route.query.q : '')
const activeTag = ref(typeof route.query.tag === 'string' ? route.query.tag : '')

// 条件变化 → 写回地址栏。replace 表示不往浏览器历史里加记录
watch([keyword, activeTag], () => {
  router.replace({
    query: {
      ...(keyword.value ? { q: keyword.value } : {}),
      ...(activeTag.value ? { tag: activeTag.value } : {}),
    },
  })
})

// 筛选结果：先按标签，再按关键词（标题 + 摘要 + 正文）
const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return posts.filter((post) => {
    if (activeTag.value && !post.tags.includes(activeTag.value)) return false
    if (!q) return true
    return `${post.title} ${post.summary} ${post.content}`.toLowerCase().includes(q)
  })
})

// 再点一次同一个标签 = 取消筛选
function toggleTag(name) {
  activeTag.value = activeTag.value === name ? '' : name
}

function resetFilters() {
  keyword.value = ''
  activeTag.value = ''
}
</script>

<template>
  <h1 class="page-title">文章</h1>

  <input
    v-model="keyword"
    class="search"
    type="search"
    placeholder="搜索标题、摘要或正文…"
    aria-label="搜索文章"
  />

  <div v-if="tags.length" class="tag-list">
    <button
      v-for="tag in tags"
      :key="tag.name"
      class="tag"
      :class="{ 'tag-active': activeTag === tag.name }"
      type="button"
      @click="toggleTag(tag.name)"
    >
      {{ tag.name }}
      <span class="tag-count">{{ tag.count }}</span>
    </button>
  </div>

  <p class="result-count">
    共 {{ filtered.length }} 篇
    <button v-if="keyword || activeTag" class="reset" type="button" @click="resetFilters">
      清除筛选
    </button>
  </p>

  <p v-if="filtered.length === 0" class="empty">没有匹配的文章，换个关键词或标签试试。</p>

  <ul class="post-list">
    <li v-for="post in filtered" :key="post.slug" class="post-item">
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
  margin-bottom: 20px;
}

.search {
  width: 100%;
  padding: 10px 14px;
  font-size: 15px;
  font-family: inherit;
  color: var(--text);
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  outline: none;
}

.search:focus {
  border-color: var(--accent);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.tag {
  padding: 3px 10px;
  font-size: 13px;
  font-family: inherit;
  color: var(--text-muted);
  background: none;
  border: 1px solid var(--border);
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.tag:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* 选中态：提高优先级（.tag.tag-active 比 .tag:hover 更高），
   并覆盖「选中 + 悬停」的情况，否则白字会被悬停规则改成赭石色，和底色一样就隐形了 */
.tag.tag-active,
.tag.tag-active:hover {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
}

.tag-count {
  margin-left: 2px;
  opacity: 0.7;
}

.result-count {
  margin: 18px 0 0;
  font-size: 13px;
  color: var(--text-muted);
}

.reset {
  margin-left: 8px;
  padding: 0;
  font-size: 13px;
  font-family: inherit;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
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
