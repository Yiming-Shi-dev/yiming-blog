import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// 全站样式，必须在 App 之前引入
import './styles/main.css'

// 先把路由插件装上，再挂载 App
createApp(App).use(router).mount('#app')
