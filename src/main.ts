
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
// 全局样式统一在此引入，避免每个演示页重复 import
import 'element-plus/dist/index.css';
import 'webtopo-svg-edit-pro/dist/style.css';
import 'virtual:windi.css';
import 'virtual:svg-icons-register';
import '@/styles/index.css';
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
