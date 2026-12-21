<script setup>
// 404 页：地址匹配不上任何路由时显示
import { RouterLink } from 'vue-router'
</script>

<template>
  <h1 class="title">404</h1>
  <p class="desc">这个地址不存在。</p>
  <p><RouterLink to="/">← 回到首页</RouterLink></p>
</template>

<style scoped>
.title {
  font-size: 40px;
  margin-bottom: 8px;
}

.desc {
  color: var(--text-muted);
}
</style>
