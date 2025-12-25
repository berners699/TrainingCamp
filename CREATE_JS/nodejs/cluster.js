const cluster = require('node:cluster');
const http = require('node:http');
if (cluster.isPrimary) {
    cluster.fork();
    cluster.fork(); // 做多进程 
} else {
    const server = http.createServer((req, res) => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        file.pipe(res);
        // res.end(JSON.stringify({
        //     data: 'Hello World!',
        // }));
    });

    server.listen(8003);
}


setInterval(() => {

}, 1000)
