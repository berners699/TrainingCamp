/*
stream 流
*/
const net = require('node:net');
/*
createConnection
连接 port host
*/

let res = '';
const Response = require('./response');
// const client = net.createConnection({ port: 80, host: "www.baidu.com" }, () => {
//   // 'connect' listener.
//   console.log('connected to server!');
//   //client.write('world!\r\n'); //往流里面写
//   client.write('GET / HTTP/1.1\r\n');
//   client.write('host: www.baidu.com\r\n');
//   client.write('\r\n')
// });
const client = net.createConnection({ port: 8000 }, () => {
  // 'connect' listener.
  console.log('connected to server!');
  //client.write('world!\r\n'); //往流里面写
  client.write('GET / HTTP/1.1\r\n');
  client.write('host: 12.0.0.1\r\n');
  client.write('\r\n')
});
client.on('data', (data) => {
  console.log(data.toString());
  res += data.toString()
  // client.end(); //
});
client.on('end', () => {
  console.log('-res', res);
  const resopnse = new Response();
  resopnse.parse(res);
  // console.log('disconnected from server');
});
/*
400 bad request 错误的请求

*/
