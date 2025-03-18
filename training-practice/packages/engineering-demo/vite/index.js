const fs = require('fs');
const path = require('path');
const Koa = require('koa');
const app = new Koa();
const compilerSfc = require('@vue/compiler-sfc');
const compilerDom = require('@vue/compiler-dom');


app.use(async ctx => {
    const { url, query } = ctx.request;
    console.log('--ctx---', url, query);
    if (url === '/') {
        ctx.type = 'text/html; charset=utf-8';
        let content = fs.readFileSync('./index.html', 'utf-8');
        // 入口文件加入环境变量，告诉浏览器当前环境是开发环境
        content = content.replace('<script ', `<script>window.process = { env: { NODE_ENV: 'dev' }}</script><script `);
        ctx.body = content;
    } else if (url.endsWith('.js')) {
        // /src/main.js => 代码文件所在的位置/src/main.js
        const p = path.resolve(__dirname, url.slice(1));
        const content = fs.readFileSync(p, 'utf-8');
        ctx.type = 'application/javascript';
        ctx.body = rewriteImport(content);
    }
    // 第三方库的支持
    // 需要改写路径映射，欺骗一下浏览器 vue => /@modules/vue 别名 => 指向node_modules/vue
    else if (url.startsWith('/@modules')) {
        // node_modules/vue/ 的 es 模块入口
        // 读取 package.json 的 module 字段
        // 读取 node_modules/vue/dist/vue.runtime.esm-bundler.js 文件内容

        const prefix = path.resolve(__dirname, 'node_modules', url.replace('/@modules/', ''));
        const module = require(`${prefix}/package.json`).module;
        const p = path.resolve(prefix, module);
        const ret = fs.readFileSync(p, 'utf-8');
        ctx.type = 'application/javascript';
        ctx.body = rewriteImport(ret);
    }
    // 支持 SFC 组件
    else if (url.indexOf('.vue') > -1) {
        // 第一步 vue 文件 => template script (compiler-sfc 编译 vue 文件 => js文件)
        // n 是 vue 文件的内容
        const n = fs.readFileSync(path.resolve(__dirname, url.split('?')[0].slice(1)), 'utf-8');
        // 编译 vue 文件，得到一个描述对象 descriptor, 相当于compiler-sfc完成vue-loader的功能
        const descriptor = compilerSfc.parse(n).descriptor;
        // console.log('--descriptor---', descriptor)
        if (!query.type) {
            ctx.type = 'application/javascript';
            ctx.body = `${rewriteImport(
                descriptor.script.content.replace('export default ', 'var __script = ')
            )}
            import { render as __render } from '${url}?type=template'
            __script.render = __render
            export default __script;`;
        } else {
            // 第二步 template模板 => render 函数 (compiler-dom 把 render 函数渲染成真实 DOM)
            const template = descriptor.template;
            const render = compilerDom.compile(template.content, { mode: 'module' });
            // console.log('--render---', render)
            ctx.type = 'application/javascript';
            ctx.body = rewriteImport(render.code);
        }
    }
    // CSS 文件
    else if (url.endsWith('.css')) {
        // css 转化为 js 代码
        // console.log('---url---', url)
        const file = fs.readFileSync(path.resolve(__dirname, url.slice(1)), 'utf-8');
        // console.log('---file---', file)
        const content = `
        const css = "${file.replace(/\r\n/g, "")}"
        const link = document.createElement('style')
        link.setAttribute('type', 'text/css')
        document.head.appendChild(link)
        link.innerHTML = css;
        export default css;
        `;
        ctx.type = 'application/javascript';
        ctx.body = content;
    }
    // JSX 语法
    // TS 问题
    function rewriteImport(content) { 
        //import { createApp, h} from 'vue';
        //import { createApp, h} from '@modules/vue';
        return content.replace(/ from ['|"]([^'"]+)['|"]/g, function(s0, s1) {
            if (s1[0] !== '.' && s1[1] !== '/') {
                // 是不是一个绝对路径或相对路径 / 或 ../ ./
                return ` from '/@modules/${s1}'`;
            } else {
                return s0;
            }
        })
    }

})
app.listen(3000, () => console.log('server is running 3000'));