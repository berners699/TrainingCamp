// 渲染一个vue 实例
// 第一步，引入vue
const Vue = require('vue')

// 第二步，创建一个 renderer
const renderer = require('vue-server-renderer').createRenderer();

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
        
    // 第三步，将vue实例渲染为html字符串
    renderer.renderToString(app, (err, html)=>{
        if(err){
            res.status(500).end('Internal Server Error')
            return
        }
        res.end(`
        <!DOCTYPE html>
        <html lang="en">
            <head><title>Hello</title></head>
            <body>${html}</body>
        </html>
        `)
    })
})
server.listen(3000)