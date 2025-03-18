const fs = require('fs');
const path = require('path');
const Koa = require('koa');
const app = new Koa();

app.use(async ctx => {
    const { url, query } = ctx.request;
    console.log(url, query);
    if (url === '/') {
        ctx.type = 'text/html; charset=utf-8';
        const content = fs.readFileSync('./index.html', 'utf-8');
        // 入口文件加入环境变量，告诉浏览器当前环境是开发环境
        // content.replace('<script src="/src/main.js"></script>', `<script>window.__VUE_ENV__ = 'development'</script><script src="/src/main.js"></script>`);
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
        console.log('--prefix---', prefix)
        const module = require(`${prefix}/package.json`).module;
        console.log('--module---', module)
        const p = path.resolve(prefix, module);
        console.log('--prefix---', prefix, '---p----', p)
        const ret = fs.readFileSync(p, 'utf-8');
        ctx.type = 'application/javascript';
        ctx.body = rewriteImport(ret);
    }
    // from 'xxx'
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