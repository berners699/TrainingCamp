// 创建服务器
const express = require('express');
// 创建vue实例
const Vue = require('vue');
// 创建渲染器
const { createBundleRenderer } = require('vue-server-renderer');
const serverBundle = require('../dist/server/vue-ssr-server-bundle.json');
// 客户端清单
const clientManifest = require('../dist/client/vue-ssr-client-manifest.json');
const renderer = createBundleRenderer(serverBundle, clientManifest, {
    runInNewContext: false,
    template: require('fs').readFileSync('../public/index.template.html', 'utf-8'),
    clientManifest
});
const app = express();
// 中间件处理静态文件请求
app.use(express.static('../dist/client', {index: false}));

// 创建vue实例
const vm = new Vue({
    data() {
        return {
            msg: 'Hello Vue SSR'
        }
    },
    template: '<div>{{msg}}</div>'
});


// 将路由的处理交给vue
app.get('*', async (req, res) => {
    try {
        const context = {
            url: req.url,
            title: 'ssr test'
        }
        const html = await renderer.renderToString(context);
        res.send(html);
    } catch(err) {
        res.status(500).send('服务器错误')
    }
})
app.listen(3000, () => {
    console.log('服务器渲染开始')
});