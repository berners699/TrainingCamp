// net 传输层
const net = require('net');
const parse = require('./http_state_machine.js')
const client = net.createConnection({ port: 8000 }, () => {
  // 'connect' listener.
  client.write('GET / HTTP/1.1\r\n');//request line
  client.write('HOST: 127.0.0.1\r\n\r\n'); //request headers
  //client.write('world\r\n\r\n');
});
client.on('data', (data) => {
  // data <Buffer类型
  //console.log('data,--', data)
  //console.log(data.toString())
  //console.log(JSON.stringify(data.toString()))
  parse(data.toString())
  /**
   * response
   * HTTP/1.1 200 OK        ---status line
   * Content-Type: text/html               ---
   * Date: Mon, 23 Dec 2019 06:46:19 GMT   headers
   * Connection: keep-alive
   * Transfer-Encoding: chunked            ---
   * 
   * 26                           ---
   * <html></html>                body
   * 0                            ---
  */
  client.end();
});
client.on('end', () => {
  console.log('disconnected from server');
});