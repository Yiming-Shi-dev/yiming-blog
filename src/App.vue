<script setup>
// 根组件：页头 + 内容区 + 页脚，全站只有这一份
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <RouterLink to="/" class="site-title">我的博客</RouterLink>
      <p class="site-tagline">记录学到的东西</p>
    </div>
  </header>

  <main class="site-main">
    <div class="wrap">
      <RouterView />
    </div>
  </main>

  <footer class="site-footer">
    <div class="wrap">© 2026 我的博客</div>
  </footer>
</template>

<style scoped>
/* 页面整体结构：头、身、脚 */
.site-header {
  border-bottom: 1px solid var(--border);
  padding: 32px 0 24px;
}

.site-title {
  font-family: Georgia, 'Times New Roman', 'Songti SC', 'SimSun', serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.5px;
}

.site-tagline {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--text-muted);
}

/* 内容区限制最大宽度并居中，太宽的行不便于阅读 */
.wrap {
  max-width: 680px;
  margin: 0 auto;
  padding: 0 24px;
}

.site-main {
  padding: 40px 0 64px;
  min-height: 60vh;
}

.site-footer {
  padding: 24px 0 40px;
  font-size: 13px;
  color: var(--text-muted);
  border-top: 1px solid var(--border);
}

@media (max-width: 640px) {
  .site-header {
    padding: 24px 0 18px;
  }

  .site-main {
    padding: 28px 0 48px;
  }
}
</style>
