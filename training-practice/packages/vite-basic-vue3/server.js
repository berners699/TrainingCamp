const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const { createServer: createViteServer } = require('vite');

async function createServer(isProd = process.env.NODE_ENV === 'production') {
    const resolve = p => path.join(__dirname, p);
    const manifest = isProd ? await import('./dist/client/ssr-manifest.json') : {};
    let vite;
    if (!isProd) {
        vite = await createViteServer({
            server: {
                //middlewareMode: 'html',
                middlewareMode: 'ssr'
            },
        })
        app.use(vite.middlewares);
    } else {
        app.use(
            require('serve-static')(resolve('dist/client'), {
                index: false
            })
        )
    }
    app.use('*', async (req, res) => {
        const url = req.originalUrl;
        let template;
        let render;
        try {
            if (!isProd) {
                template = fs.readFileSync(resolve('./index.html'), 'utf-8');
                template = await vite.transformIndexHtml(url, template);

                render = await vite.ssrLoadModule('./src/entry-server.js');
            } else {
                template = fs.readFileSync(resolve('./dist/client/index.html'), 'utf-8');
                render = (await import('./dist/server/entry-server.js')).render;
            }

            const appHtml = await render(url, manifest);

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
