import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy'
const { resolve } = require('path');
// import vueJsx from '@vitejs/plugin-vue-jsx'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), legacy({
    targets: ['defaults', 'not IE 11']
  })],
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
  },
  build: {
    target: 'es2015',
    rollupOptions: {
      output: {
        inlineDynamicImports: false, // 禁用 inlineDynamicImports
        // manualChunks(id) {
        //   if (id.includes('node_modules')) {
        //     return id.toString().split('node_modules/')[1].split('/')[0].toString();
        //   }
        // }
      },
      input: {
        main: resolve(__dirname, 'index.html'),
        nested: resolve(__dirname, 'nested/index.html')
      }
    }
  }
})
