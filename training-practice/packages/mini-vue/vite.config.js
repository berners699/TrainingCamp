import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true, // jest like 语法
    environment: 'happy-dom', // 测试dom环境
  }
})
