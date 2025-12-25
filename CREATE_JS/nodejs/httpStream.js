const http = require('node:http');
const fs = require('node:fs');
const file = fs.createReadStream('./data.json');
// Create a local server to receive data from
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    file.pipe(res)
    // res.end(JSON.stringify({
    //     data: 'Hello World!',
    // }));
});

server.listen(8000);