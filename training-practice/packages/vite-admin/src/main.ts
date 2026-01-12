// import { add } from '~/add';
// const s: string = '1234'
// console.log(s, 'hello typeScript')
// console.log('add---', add(3, 6))
// document.querySelector('#app')!.innerHTML = 'hello dom';

import { createApp, h } from "vue";
import { createRouter, createWebHistory } from 'vue-router';
import { createPinia } from "pinia";
import App from "./App.vue";

// const App = {
//     render() {
//         return h('div', {}, [
//             [
//                 'hello vue ~~~~~'
//             ]
//         ])
//     }
// }
import routes from "~pages";
const router = createRouter({
    history: createWebHistory(),
    routes
    // routes: [
    //     { path: '/', component: () => import('~/pages/index.vue') },
    //     { path: '/about', component: () => import('~/pages/About.vue') }
    // ]
})
// const pinia = createPinia();
const app = createApp(App);
app.use(router);
// app.use(pinia);
// 自动加载
Object.values(import.meta.glob('./modules/*.ts', { eager: true })).forEach((item: any) => {
    item.install?.({ app })
})
// import.meta.globEager('./modules/*.ts')
app.mount('#app');


