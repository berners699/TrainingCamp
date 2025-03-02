const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const { createServer: createViteServer } = require('vite');

async function createServer() {
    const vite = await createViteServer({
        server: {
            //middlewareMode: 'html',
            middlewareMode: 'ssr'
        },
    })
    app.use(vite.middlewares);
    app.use('*', async (req, res) => {
        const url = req.originalUrl;
        try {
            let template = fs.readFileSync(path.resolve(__dirname, './index.html'), 'utf-8');
            template = await vite.transformIndexHtml(url, template);

            const { render } = await vite.ssrLoadModule('./src/entry-server.js');
            const appHtml = await render(url);

            const html = template.replace('<!--app-html-->', appHtml)
            console.log('---template---', template, '----appHtml----', appHtml, html)
            // res.send(html);
            res.status(200)
                .set({ 'Content-Type': 'text/html' })
                .end(html)
        } catch (err) {
            vite.ssrFixStacktrace(err);
            console.log('---errr--', err);
            res.status(500).end(err.message)
        }
    })
    app.listen(13000, () => {
        console.log('server is running at http://localhost:13000');
    });
}
createServer();
