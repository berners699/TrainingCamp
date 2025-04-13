const fs = require('fs');
const path = require('path');

const toAbsolute = p => path.resolve(__dirname, p);

const template = fs.readFileSync(toAbsolute('dist/static/index.html'), 'utf-8');
const { render } = require('dist/server/server-entry.js');
const routesToPerender = fs.readdirSync(toAbsolute('src/pages'))
    .map(file => {
        const name = file.replace('/\.jsx$/', '').toLowerCase();
        return name === 'home' ? '/' : `/${name}`
    });

; (async () => {
    for (const url of routesToPerender) {
        const context = {};

        const appHtml = await render(url, context);
        const html = template.replace('<!--app-html-->', appHtml);
        const filePath = `dist/static/${url === '/' ? '/index' : url}.html`;
        fs.writeFileSync(toAbsolute(filePath), html);
    }
})()

