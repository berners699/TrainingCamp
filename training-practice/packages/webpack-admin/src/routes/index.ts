import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: () => import('@/views/Home.vue') },
        { path: '/react', component: () => import('@/views/React.vue') }
    ]
});

export default router;
