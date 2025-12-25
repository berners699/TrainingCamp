
// 自己写一个 pipe 工具
// class MyStream {
//     constructor() {
//         this.data = ''
//     }
//     emit() {
//         console.log('emit-', ...arguments)
//     }
//     once() {
//         console.log('once-', ...arguments)
//     }
//     on() {
//         console.log('on-', ...arguments)
//     }
//     write(chunk) {
//         this.data += chunk
//     }
//     end() {
//         console.log('end', this.data)
//     }
// }

const EventEmitter = require('node:events');
class MyStream extends EventEmitter {
    constructor() {
        super();
        this.data = ''
    }
    write(chunk) {
        this.data += chunk;
        console.log('---my-stream-write---', chunk, chunk.toString())
    }
    end() {
        console.log('end', this.data)
        this.emit('end')
    }
    pipe() {

    }
}

module.exports = MyStream