import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  root: path.resolve(__dirname, './'),
  plugins: [vue()],
  rollupOptions: {
    input: {
      index: path.resolve(__dirname, './index.html')
    }
  },
  build: {
    outDir: path.resolve(__dirname, '../server/assets')
  }
})
