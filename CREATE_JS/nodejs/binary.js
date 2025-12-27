// nodejs 核心三大模块： stream, process, binary

// binary 二进制： nodejs 和 js 不一样

// js 环境：
// TypedArray 对象描述了底层二进制数据缓冲区的类数组视图
// TypedArray 分为：int 系列，float 系列，bigint 系列， uint 系列
// 大体分析：整数 和 浮点数
// number 类型对应 float64
// 访问内存的基本单位是 byte
// 一个字节等于 8 个比特位
// 一个字节最多表示 256 种状态
// 位运算：& &= | ^ ~ |= << >> 优先级比加减乘除低

let buff = new Uint8Array(8);
// console.log(buff.buffer);

let buff2 = new Uint8Array(buff.buffer);

// buff 和 buff2 指向同一个内存地址
// buff[0] = 128;
// buff2 也会变

let buff3 = new Float64Array(buff.buffer); // 仍然共享 buff 的内存


buff3[0] = 0.1

let res = [...buff2].map((e) => {
    let v = e.toString(2);
    return v.padStart(8, '0');
})
// console.log(res)
// float64 浮点数: 第一位符号位，后11位数， 后52 位数
// 一块内存可以被解释成 unit8array 、float64array、等，内存是一个无属性的东西
// byte 就是一个中立的数据存储，我们通过语言和类型让它有了意义
// TypedArray 就是让内存有了意义, 它可以共享内存的情况下，解读成各种数据类型
// js 不太关注内存
// c 有指针，一定要理解内存
//
// utf16
// js 中的字符串长度，是 utf16 编码的长度



// node 环境, buffer 模块 , 也是表示 二进制
//  
const { Buffer } = require('node:buffer');
const buf = Buffer.alloc(5);
// console.log('--buf---', buf); // --buf--- <Buffer 00 00 00 00 00> , 5个字节
//

const buf2 = Buffer.from('abc'); // 默认是 utf8
// console.log('--buf2---', buf2)

const buf3 = Buffer.from('abc', 'utf16le'); // 指定 utf16， 占了两个字节
// console.log('--buf3---', buf3, buf3.buffer) // 默认 ArrayBuffer 类型

// 如果想取其中的内容，我们需要把它转成 unit8Array
const buf4 = new Uint8Array(buf3.buffer);
// console.log('--buf4---', buf4);

// 指定起始位置，长度
// 默认是整个 buffer 的内容
const buf5 = new Uint8Array(buf3.buffer, buf3.byteOffset, buf3.length);
// console.log('--buf5---', buf5);


// node 环境中的字符编码：



// node 中的流， stream
const fs = require('node:fs');

const file = fs.createReadStream('./node.png');

/***
 * @description js中 buffer, 方式一
 * let chunkBufferWrap = new Uint8Array(75 * 1024);
 * let i = 0;
 * file.on('data', (chunk) => {
 *       // 读过来的有多个chunk
        // 创建 buffer ，放入chunk
        for (let item of chunk) {
            chunkBufferWrap[i] = item;
            i++;
        }
    })

 *   file.on('end', () => {
 *       console.log('---end----', chunkBufferWrap)
 *   })
*/

// node 中的 buffer 方式二

const chunkBufferWrap2 = Buffer.alloc(75 * 1024);
let sourceStart = 0;

file.on('data', (chunk) => {
    chunk.copy(chunkBufferWrap2, sourceStart);
    sourceStart += chunk.length;
})
file.on('end', () => {
    console.log(chunkBufferWrap2);
})
// 操作 stream 的时候，尽量保留 buffer 的状态去操作，不要转成 string, 除非打印，
// 所有的操作都是 string 操作，都是很耗时的





