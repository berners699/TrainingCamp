import { ref } from "vue";
import RouterLink from "./RouterLink"
import RouterView from "./RouterView"

export function createRouter(options) {
    // router 实例
    const router = {
        options,
        current: ref(window.location.hash.slice(1) || '/'),
        install(app) {
            const router = this
            // 1. 注册 两个组件
            app.component('RouterLink', RouterLink)
            app.component('RouterView', RouterView)

            // 2. 注册$router
            app.config.globalProperties.$router = router
            // app.config.globalProperties.$route  = route
        }
    }
    // 监听 事件
    window.addEventListener('hashchange', () => {
        // 变化保存到 current 并触发 routerView 更新
        router.current.value = window.location.hash.slice(1)
    })
    return router
}