const Vue = require("vue");
const server = require("express")();
const template = require('fs').readFileSync('./index.template.html', 'utf-8');

// case2： 创建一个renderer
const renderer = require("vue-server-renderer").createRenderer({
  template
});

const context = {
  title: 'vue ssr',
  meta: `
      <meta name="keyword" content="vue,ssr">
      <meta name="description" content="vue srr demo">
  `,
};

server.get("*", (req, res) => {
  // case1： 创建一个vue实例
  const app = new Vue({
    data: {
      url: req.url
    },
    template: `<div>访问的 URL 是： {{ url }}</div>`,
  });

  // case3: 将vue实例渲染为HTML
  renderer
    .renderToString(app, context, (err, html) => {
      if (err) {
        res.status(500).end('Internal Server Error')
        return;
      }
      res.end(html);
    })
});
server.listen(3001);
