// 渲染一个vue 实例
// 第一步，创建一个vue实例
const Vue = require('vue')
const app = new Vue({
  template: '<div>Hello</div>'
})
// 第二步，创建一个 renderer
const renderer = require('vue-server-renderer').createRenderer();
// 第三步，将vue实例渲染为html字符串
renderer.renderToString(app, (err, html)=>{
    if(err){
        throw err;
    }
    console.log(html);
})