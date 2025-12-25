const EventEmitter = require('node:events');
class StringStream extends EventEmitter {
    constructor(string) {
        super();
        this.data = string;
    }
    write() {

    }
    end() {

    }
    on() {
        console.log(
            '-on-', arguments
        )
    }
    pipe(stream) {
        // console.log(
        //     '-pipe-', arguments
        // )
        stream.write(this.data);
    }
}

const stream = new StringStream('hello');
stream.pipe(process.stdout)
/**
 * 触发三个事件: unpipe, close, finish
 *
 *
*/
// process.stdin.pipe(stream)