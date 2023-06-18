***http 是一个基于tcp传输的文本协议（传123是字符串123）
-网络传输最终是二进制传输
-1.1，2.0版本是基于tcp传输的，3.0还可以基于quick协议
-node中tcp对应的是net的包
-node中服务包对应的是http的包
-http标准是IETF组织的


---Request line
POST        /        HTTP/1.1
method      path     http version
GET
PUT
DELETE
UPDATE
OPTIONS

---headers
Host: 127.0.0.1
Content-Type: application/x-www-form-urlencoded

key/value结构，headers结束有个空行

---body
field1=aaa&code=x%3D1

发给服务端的时候，他的所有的换行都是 \r\n


---status line
HTTP/1.1        200                         OK
http version    http状态码                   http响应文本
                2开头表示请求成功
                3开头表示需要浏览器自动处理
                4开头表示请求的不对
                5开头表示服务器错误

---headers
Content-Type: text/html
文件类型：text/plain
         xml
         图片
         视频
Date: Mon, 23 Dec 2019 06:46:19 GMT
日期
Connection: keep-alive
高版本http使用
Transfer-Encoding: chunked
对应于请求体的 Content-Type ，决定了响应内容以什么样的格式传输
默认chunked 分片，会把内容分成片，每个片叫做一个chunk,它是以一个长度开头独占一行，
    后面是对应数量的内容，至到遇到长度为0的结束


26
<html><body>hello word</body></html>
0





