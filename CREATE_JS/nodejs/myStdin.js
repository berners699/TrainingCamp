// stdin 的api
const process = require('node:process');

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding('utf8');
/**
 * 比较两个值是否相等
 * 
 * @param {*} a 第一个值
 * @param {*} b 第二个值
 * @returns {boolean} 如果两个值的 JSON 字符串表示相同则返回 true，否则返回 false
 */
const isEqual = (a, b) => {
    return JSON.stringify(a) === JSON.stringify(b)
}
const upKey = [27, 91, 65];
const rightKey = [27, 91, 67];
const downKey = [27, 91, 66];
const leftKey = [27, 91, 68];
// 将文字变成红色
process.stdout.write('\033[31m');
// 添加背景颜色, 还可以给文字加一些修饰，如下划线，删除线，和css一样，只是功能有限
process.stdout.write('\033[46m');
// 加闪烁
process.stdout.write('\033[5m');
// 加下划线
process.stdout.write('\033[4m');

// 制表符

process.stdin.on("data", (chunk) => {
    // console.log('--chunk---', chunk.split('').map(v => v.charCodeAt(0)))
    if (chunk.charCodeAt(0) == 27 && chunk.length === 1) {
        process.exit(0);
    }
    if (isEqual(chunk, upKey)) {
        process.stdout.write('\033[1A')
    } else if (isEqual(chunk, downKey)) {
        process.stdout.write('\033[1B')
    } else if (isEqual(chunk, rightKey)) {
        process.stdout.write('\033[1C')
    } else if (isEqual(chunk, leftKey)) {
        process.stdout.write('\033[1D')
    } else {
        process.stdout.write(chunk)
    }
})
/**
 * --chunk--- [ 27, 91, 65 ] , 上
    --chunk--- [ 27, 91, 67 ] , 右
    --chunk--- [ 27, 91, 66 ] , 下
    --chunk--- [ 27, 91, 68 ] , 左
    --chunk--- [27] esc 键
*/