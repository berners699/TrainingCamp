import type { App } from 'vue'
import Button from './src/button.tsx'

// 具名导出
export {Button}

// 导出插件
export default {
    install(app: App) {
        app.component( Button?.name || '按钮', Button)
    }
}