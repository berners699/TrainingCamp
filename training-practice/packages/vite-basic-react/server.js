const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

async function createServer(isProd = process.env.NODE_ENV === 'production') {
    const resolve = p => path.join(__dirname, p);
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

                render = (await vite.ssrLoadModule('./src/entry-server.jsx')).render;
            } else {
                template = fs.readFileSync(resolve('./dist/client/index.html'), 'utf-8');
                render = require('./dist/server/entry-server.js').render;
            }

            const context = {};
            const appHtml = await render(url, context);

            if (context.url) {
                return res.redirect(301, context.url)
            }

            const html = template.replace('<!--app-html-->', appHtml)
            // console.log('---template---', template, '----appHtml----', appHtml, html)
            // res.send(html);
            res.status(200)
                .set({ 'Content-Type': 'text/html' })
                .end(html)
        } catch (err) {
            !isProd && vite.ssrFixStacktrace(err);
            console.log('---errr--', err);
            res.status(500).end(err.stack)
        }
    })
}
createServer().then(({ app }) => {
    app.listen(13000, () => {
        console.log('server is running at http://localhost:13000');
    });
});
