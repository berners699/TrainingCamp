import co from 'co'
import render from 'koa-swig'
import config from '../config'
function initRender(app) {
    app.context.render = co.wrap(render({
        root: config.renderDir,
        autoescape: true,
        cache: 'memory',
        ext: 'html'
    }));
}

export default initRender;
