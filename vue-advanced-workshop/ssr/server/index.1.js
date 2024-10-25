// 渲染一个vue 实例
// 第一步，引入vue
const Vue = require('vue')

// 引入fs模块
const fs = require('fs')

// 第二步，创建一个 renderer
// 第四步，读取和传输文件到 renderer
const renderer = require('vue-server-renderer').createRenderer({
    template: fs.readFileSync('../public/index.template.html', 'utf-8')
});

// 与服务器集成
// 引入 express
const express = require('express')
// 创建 express 应用
const server = express()


server.get('*', (req, res)=>{
    //创建一个vue实例
    const app = new Vue({
        template: '<div>Hello</div>'
    })
    // 传入一个渲染上下文对象，作为renderToString函数的第二个参数，来提供插值数据
    const context = {
        title: 'Hello ssr',
        meta: `
        <meta name="keywords" content="ssr,vue">
        <meta name="description" content="ssr,vue">
        `
    }
        
    // 第三步，将vue实例渲染为html字符串
    renderer.renderToString(app, context, (err, html)=>{
        if(err){
            res.status(500).end('Internal Server Error')
            return
        }
        res.send(html)
        // res.end(`
        // <!DOCTYPE html>
        // <html lang="en">
        //     <head><title>Hello</title></head>
        //     <body>${html}</body>
        // </html>
        // `)
    })
})
server.listen(3000)