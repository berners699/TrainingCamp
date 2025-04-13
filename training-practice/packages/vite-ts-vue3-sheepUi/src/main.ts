import { createApp } from 'vue'
import './index.scss'
import App from './App.vue'
import Button from './button'

// 使用全量导出
import StudyUi from '../build'
createApp(App)
    .use(StudyUi)
    .mount('#app')
