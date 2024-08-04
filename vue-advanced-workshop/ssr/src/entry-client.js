// 客户端入口，仅运行于浏览器
// 用于挂载、激活 app
import createApp from './app'

const {app, router} = createApp();
router.onReady(() => app.$mount('#app'))
