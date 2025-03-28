const co = require('co');
const render = require('koa-swig');
const config = require('../config');
function initRender(app) {
    app.context.render = co.wrap(render({
        root: config.renderDir,
        autoescape: true,
        cache: 'memory',
        ext: 'html'
    }));
}

module.exports = initRender;
