const process = require('process')

// console.log('\033[1Aa')
// \033[1A 光标上移一行, \033[1B 光标下移一行, \033[1C 光标右移一格, \033[1D 光标左移一格

// 控制字符，1 表示重复次数，
let flag = true;
let n = 0
const fn = () => {

    if (flag) {
        if (n > 0) {
            process.stdout.write('\033[11D')
        }
        process.stdout.write('Hello World')

    } else {
        process.stdout.write('\033[11D' + ' '.repeat(11))

    }
    flag = !flag;
    n++;
}
setInterval(() => {
    // console.log('\033[1A')
    fn();
}, 300)

// stream
// 