const http = require('node:http');
const process = require('node:process');
const fs = require('node:fs');
const file = fs.createReadStream('./data.json');
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    file.pipe(res);
    // res.end(JSON.stringify({
    //     data: 'Hello World!',
    // }));
});

server.listen(8001);


