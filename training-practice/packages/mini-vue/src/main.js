// import { createApp } from './mini-vue'
import { createApp, h } from 'vue';
// import { createVNode } from './mini-vue/runtime-core/vnode'
import './style.css'
import App from './App.vue'
import router from './mini-router'
createApp(App).use(router).mount('#app')

