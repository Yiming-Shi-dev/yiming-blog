---
title: Vue Router 学习笔记
date: 2026-12-27
summary: 把路由从「地址 → 组件」这张对照表讲清楚：怎么写、怎么传参、怎么兜底。
tags: Vue, 路由
---

## 为什么需要路由 🤔

单页应用的页面切换其实只有一张 HTML，所谓"跳转"是换掉某个区域里渲染的组件。
路由做的事就是维护「地址 → 组件」这张对照表。

![Vue Router 工作流程图](/images/vue-router-flow.svg)

看上图就明白了：地址变了 → 查表 → RouterView 换内容 → 组件上屏，全程没有整页刷新 ✨

## 三个核心概念 🧩

- **routes**：对照表本身 📖
- **RouterView**：占位符，决定当前组件渲染在哪 📍
- **RouterLink**：被拦截的 `<a>`，点击不刷新整页 🔗

## 最小示例 🚀

```js
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('@/views/HomeView.vue') },
    { path: '/article/:slug', component: () => import('@/views/ArticleView.vue') },
  ],
})
```

只要这么几行，路由就配好了，比想象中简单 😄

## 动态路由与取值 🔗

路径里的 `:slug` 是占位段，实际值从 `route.params.slug` 读。
用 `computed` 包一层，地址变了会自动重新计算。

## 待补充 📝

- [ ] 路由守卫（beforeEach）的实际用途
- [ ] history 模式与 hash 模式的取舍
- [ ] 404 兜底为什么必须写在最后

慢慢补，不着急 ☕
