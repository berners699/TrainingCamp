//1、 引入http ,url 模块
const http = require('http');
const url = require('url');

//2、创建服务
const server = http.createServer(function(req, res){
    //设置响应头的编码格式为 utf-8
    res.setHeader('content-type', 'text/html;charset=utf8');
    //获取请求地址
    const urlObj = url.parse(req.url);
    //获取请求参数
    //console.log('---请求参数----', JSON.stringify(req, null, 4))
    //每次刷新时，浏览器会默认一次会请求favicon.io，不响应此次请求
    if(urlObj.path === 'favi  con.ico') return;

    //判断请求类型
    if(req.method === 'GET') {
        console.log('收到GET请求，请求路径：', urlObj.pathname, '请求参数：', urlObj.query)
    }
    if(req.method === 'POST') {
        console.log('收到POST请求，请求路径：', urlObj.pathname, '请求参数：', urlObj.query)
    }

    //res.end的作用
    //(1)、向客户端发送内容
    //(2)、结束本次响应
    //res.end('<h1>当前请求参数：<span style="color:red">'+ urlObj.query +'</span></h1>')
})

//启动服务
server.listen(8081, function() {
    console.log('服务成功启动，端口：8081')
})