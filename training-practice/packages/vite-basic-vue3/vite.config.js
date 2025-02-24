import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import vueJsx from '@vitejs/plugin-vue-jsx'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    // include: ['vue-demi'],
  },
  // cacheDir: './.cache',
  resolve: {
    alias: {
      '@styles': '/src/assets/styles'
    }
  },
  css: {
    modules: {
      localsConvention: 'camelCase'
    }
  }
})
