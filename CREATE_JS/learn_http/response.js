class Response {
    constructor() {
        this.statusCode = '';
        this.headers = '';
        this.body = '';
    }
    parse(data) {
        const line = /[^\r]*\r\n/g;
        // 求得statuLine
        const stateLine = line.exec(data);
        const list = stateLine[0].split(' ')
        this.statusCode = list[1];
        
        // while ((result = line.exec(data))) {
        //     console.log('--result=--', result);
        // }
        //求得statu headers
        while (true) {
            const headerLine = line.exec(data);
            if (!headerLine[0] || headerLine[0] === '\r\n') {
                break;
            }
            this.headers += headerLine;
        }

        //求得statu body
        while (true) {
            let bodyLine = line.exec(data);
            const start = line.lastIndex;
            //console.log('---bodyLine--', bodyLine)
            const end = start+parseInt(bodyLine, 16);
            if (end === 0 || !end) {
                break;
            }
            line.lastIndex += (end +1);
            this.body = data.slice(start, end);
            // console.log('----this.body---', this.body)
            // while ((bodyLine = line.exec(data))) {
            //     this.body += bodyLine[0]
            // }
        }

    }
}
// const str = 'I am teapot';
// const reg = /[a-z]+ |[a-z]+$/ig;
// console.log('----lastIndex---', reg.lastIndex)
// console.log('----res---', reg.exec(str))
// console.log('----lastIndex---', reg.lastIndex)
// console.log('----res---', reg.exec(str))
// console.log('----lastIndex---', reg.lastIndex)
// console.log('----res---', reg.exec(str))
module.exports = Response