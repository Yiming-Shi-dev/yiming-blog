# yuanshenblog

个人博客，Vue 3 + Vite，纯 JavaScript。

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### 预览构建产物

```sh
npm run preview
```

## 写一篇新文章

在 `src/content/` 下新建一个 `.md` 文件，**文件名就是文章的 URL**（`hello-world.md` → `/article/hello-world`）。

文件顶部用 frontmatter 写元信息：

```md
---
title: 文章标题
date: 2026-12-21
summary: 一句话摘要，显示在首页列表里
---

正文从这里开始……
```

正文里的 `##`、`###` 标题会自动生成锚点，并被收进文章顶部的目录。

## 部署

### 1. 构建

```sh
npm run build
```

产物在 `dist/` 目录，把这个目录的内容上传到静态服务器即可。`dist/` 是纯静态文件，不需要 Node 环境。

### 2. 必须配置回退规则（重要）

本站路由用的是 history 模式，地址形如 `/article/hello-world`。这类地址在服务器上**并不存在对应文件**，如果直接访问或刷新，服务器会返回 404。

解决办法：让服务器把所有找不到的路径都返回 `index.html`，交给前端路由处理。

项目已经内置了对应文件 [public/_redirects](public/_redirects)，构建时会自动复制到 `dist/_redirects`，内容就是一行：

```
/*  /index.html  200
```

**所以：**

- **Netlify / Cloudflare Pages**：直接上传 `dist/` 就能用，`_redirects` 会被平台自动读取，无需额外配置。
- **Vercel**：导入时框架预设选 Vite，默认已包含回退规则。
- **自己的服务器（Nginx）**：`_redirects` 文件对 Nginx 无效，需要在站点配置里手写：

  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

- **GitHub Pages**：把 `dist/index.html` 复制一份命名为 `404.html` 作为回退；另外它是子路径部署，需要按下一节设置 `base`。

### 3. 部署到子路径时

如果站点地址不是域名根目录（例如 `https://example.com/blog/`），要在 [vite.config.js](vite.config.js) 里加 `base`：

```js
export default defineConfig({
  base: '/blog/',
  // ...其余配置
})
```

否则 JS、CSS、favicon 的路径都会指向根目录而加载失败。

