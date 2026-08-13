import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
const app = createApp(App)

// Pinia 상태 관리, Vue Router, Element Plus UI Library 전역 등록
app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.mount('#app')
