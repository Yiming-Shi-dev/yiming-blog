<script setup>
// 根组件：页头 + 内容区 + 页脚，全站只有这一份
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="wrap header-inner">
      <div>
        <RouterLink to="/" class="site-title">一鸣随笔</RouterLink>
        <p class="site-tagline">随手记录心得</p>
      </div>
      <img src="/images/avatar.jpg" alt="一鸣的头像" class="avatar" />
    </div>
  </header>

  <main class="site-main">
    <div class="wrap">
      <RouterView />
    </div>
  </main>

  <footer class="site-footer">
    <div class="wrap">© 2026 一鸣随笔</div>
  </footer>
</template>

<style scoped>
/* 页面整体结构：头、身、脚 */
.site-header {
  border-bottom: 1px solid var(--border);
  padding: 32px 0 24px;
}

/* 页头一行：左侧站名+副标题，右侧头像，两端对齐 */
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 圆形头像：方形图自动裁成圆，object-fit 保证不变形 */
.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--border);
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
