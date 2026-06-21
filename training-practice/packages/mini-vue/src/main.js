// import { createApp } from './mini-vue'
import { createApp, h } from 'vue';
// import { createVNode } from './mini-vue/runtime-core/vnode'
import './style.css'
import App from './App.vue'
import router from './mini-router'
import { Store } from './mini-vuex/store'
createApp(App).use(Store).use(router).mount('#app')

