// 引入 vite 导出的 build 方法，用它来创建
const { defineConfig, build } = require('vite')
const vue = require('@vitejs/plugin-vue')
const vueJsx = require('@vitejs/plugin-vue-jsx')
const path = require('path')
const fs = require('fs')
const fsExtra = require('fs-extra')

// 基础配置
const baseConfig = defineConfig({
    configFile: false,
    publicDir: false,
    plugins: [vue(), vueJsx()]
})
// 入口文件
const entryFile = path.resolve(__dirname, './entry.ts')
// 组件目录
const componentsDir = path.resolve(__dirname, '../src')
// 输出目录
const outputDir = path.resolve(__dirname, '../build')

// rollup 配置
const rollupOptions = {
    // 外置
    external: ['vue', 'vue-router'],
    output: {
        globals: {
            vue: 'Vue'
        }
    }
}
// 生成 package.json 文件

const createPackageJson = name => {
    // 预设
    const fileStr = `{
      "name": "${name ? name : 'study-day-ui'}",
      "version": "0.0.0",
      "main": "${name ? 'index.umd.js' : 'study-day-ui.umd.js'}",
      "module": "${name ? 'index.mjs' : 'study-day-ui.mjs'}",
      "author": "李学生",
      "description": "羊村第n个组件库study-UI，以后村里羊圈能不能建好就看它了！",
      "repository": {
        "type": "git",
        "url": "git+https://github.com/57code/sheep-ui.git"
      },
      "keywords": ["vue3", "组件库", "tsx", "UI"],
      "license": "ISC",
      "bugs": {
        "url": "https://github.com/57code/sheep-ui/issues"
      }
    }`
    if (name) {
        // 单个组件构建
        fsExtra.outputFile(
            path.resolve(outputDir, `${name}/package.json`),
            fileStr,
            'utf-8'
        )
    } else {
        // 全量
        fsExtra.outputFile(
            path.resolve(outputDir, `package.json`),
            fileStr,
            'utf-8'
        )
    }
    
}

// 单组件按需构建
const buildSingle = async name => {
    await build(
      defineConfig({
        ...baseConfig,
        build: {
          rollupOptions,
          lib: {
            entry: path.resolve(componentsDir, name),
            name: 'index',
            fileName: 'index',
            formats: ['es', 'umd']
          },
          outDir: path.resolve(outputDir, name)
        }
      })
    )
  
    createPackageJson(name)
  }
  
// 执行创建
// 全量构建

const buildAll = async () => {
    await build(
        defineConfig({
            ...baseConfig,
            build: {
                rollupOptions,
                lib: {
                    entry: entryFile,
                    name: 'study-ui',
                    fileName: 'study-ui',
                    formats: ['es', 'umd']
                },
                outDir: outputDir
            }
        })
    )
    // 生成 package.json 文件
    createPackageJson();
}
const buildLib = async () => {
    await buildAll()

    // 按需打包  
    fs.readdirSync(componentsDir)
        .filter(name => {
            // 只要目录不要文件，且里面包含 index.ts 文件
            const componentDir = path.resolve(componentsDir, name)
            const isDir = fs.lstatSync(componentDir).isDirectory();
            return isDir && fs.readdirSync(componentDir).includes('index.ts')
        }).forEach(async file => {
            await buildSingle(file)
        })
}
buildLib()