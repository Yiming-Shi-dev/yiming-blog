import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
// 只注册常用语言，避免把整个 highlight.js（几十种语言）打进包里
import javascript from 'highlight.js/lib/languages/javascript'
import xml from 'highlight.js/lib/languages/xml'
import css from 'highlight.js/lib/languages/css'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import markdown from 'highlight.js/lib/languages/markdown'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('xml', xml) // 同时负责 html / vue 的标签高亮
hljs.registerLanguage('css', css)
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('markdown', markdown)

const md = new MarkdownIt({
  html: true,
  linkify: true,
  // 代码块交给 highlight.js 着色；返回空字符串表示「不认识这个语言」，交给 markdown-it 原样输出
  highlight(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
    }
    return ''
  },
})

// Vite 的能力：构建/启动时把 ../content 下所有 .md 的「原始文本」一次性读进来
const rawFiles = import.meta.glob('../content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// 文件名去掉 .md 就是 slug，例如 hello-world.md -> hello-world
function toSlug(filePath) {
  return filePath.split('/').pop().replace(/\.md$/, '')
}

// 自己解析文件顶部 --- 包起来的那段属性
// 只支持「key: value」一行一条，对个人博客够用，也避免多引一个在浏览器里会报错的库
function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) return { data: {}, content: raw }

  const data = {}
  match[1].split(/\r?\n/).forEach((line) => {
    const separator = line.indexOf(':')
    if (separator === -1) return
    const key = line.slice(0, separator).trim()
    let value = line.slice(separator + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  })

  return { data, content: raw.slice(match[0].length) }
}

// 把日期统一成 2026-12-21 这种字符串，方便排序和显示
function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toISOString().slice(0, 10)
}

// frontmatter 里的 tags 写成 `tags: 前端, Vue` 或 `tags: [前端, Vue]` 都认
function parseTags(value) {
  if (!value) return []
  return value
    .replace(/[[\]]/g, '')
    .split(/[,，、]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
}

// 把所有文章解析成数组，并按日期倒序（新的在前）
export function getAllPosts() {
  return Object.entries(rawFiles)
    .map(([filePath, raw]) => {
      const { data, content } = parseFrontmatter(raw)
      const slug = toSlug(filePath)
      return {
        slug,
        title: data.title || slug,
        date: formatDate(data.date),
        summary: data.summary || '',
        tags: parseTags(data.tags),
        content,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

// 按 slug 找单篇文章，找不到返回 undefined
export function getPostBySlug(slug) {
  return getAllPosts().find((post) => post.slug === slug)
}

// 统计所有标签及每个标签下的文章数，按文章数从多到少排
export function getAllTags() {
  const counter = new Map()
  getAllPosts().forEach((post) => {
    post.tags.forEach((tag) => {
      counter.set(tag, (counter.get(tag) || 0) + 1)
    })
  })
  return [...counter.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

// 找相邻文章：列表是新的在前，所以上一篇 = 更新的那篇，下一篇 = 更旧的那篇
export function getPostNeighbors(slug) {
  const posts = getAllPosts()
  const index = posts.findIndex((post) => post.slug === slug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: posts[index - 1] || null,
    next: posts[index + 1] || null,
  }
}

// 给 h2/h3 加上 id，并顺手收集成目录数据
// 返回 { html: 处理后的正文, toc: [{ id, text, level }] }
export function renderPost(content) {
  const toc = []
  const usedIds = {}

  const html = md.render(content).replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (match, level, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim()

    // 标题转成 id：小写、空格换横线，中文原样保留（浏览器地址栏里能用）
    let id = text.toLowerCase().replace(/\s+/g, '-')
    // 防止两篇文章里出现同名标题导致锚点冲突
    if (usedIds[id]) {
      usedIds[id] += 1
      id = `${id}-${usedIds[id]}`
    } else {
      usedIds[id] = 1
    }

    toc.push({ id, text, level: Number(level) })
    return `<h${level} id="${id}">${inner}</h${level}>`
  })

  return { html, toc }
}
