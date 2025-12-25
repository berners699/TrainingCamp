const fs = require("node:fs");
const process = require("node:process");

const txt = fs.createReadStream('./data.txt');

const myStream = require('./myStream.js');


// txt.on('data', (chunk) => {
//     console.log(chunk, chunk.toString())
// })
// txt.on('end', (chunk) => {
//     console.log('--end---', chunk)
// })
// console.log(txt)

// 将读取的数据写入到另一个文件中
// txt.pipe(fs.createWriteStream('./data3.txt'))
// 将读取的数据写入到控制台中，因为标准输出是流，文件也是流，网络也是流，其他大多数情况下我们将这个流 pipe 一下就好了，

// txt.pipe(process.stdout)
// 将读取的数据写入到自定义的流中
// txt.pipe(new myStream())
// 将键盘输入的数据写入到自定义的流中
// process.stdin.pipe(new myStream());

// 将键盘输入的数据写入到控制台中
process.stdin.pipe(process.stdout)

// stdin stdout stderr 这些都是流，我们可以通过 pipe 来将它们连接起来


// pipe
// const data2 = fs.createWriteStream('./data2.txt')
// data2.write('hello')
// data2.end('-1-')