import Vue from 'vue'
import Router from 'vue-router'

import IndexComp from '@/components/index-comp'
import DetailComp from '@/components/detail-comp'

Vue.use(Router)

// 每次用户请求都需要创建router实例
export default function createRouter() {
    return new Router({
        mode: 'history',
        routes: [
            { path: '/', component: IndexComp },
            { path: '/detail', component: DetailComp }
        ]
    })
}
