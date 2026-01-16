import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "@/pages/dashboard/index.vue";
const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: () => import('@/pages/index.vue') },
        { path: '/about', component: () => import('@/pages/About.vue') },
        {
            path: '/dashboard', component: Dashboard,
            children: [
                { path: '/a', component: () => import('@/pages/dashboard/abc.vue') },
                { path: '/b', component: () => import('@/pages/dashboard/edf.vue') }
            ]
        }
    ]
});

export default router;
