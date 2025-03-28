const koa = require('koa');
const render = require('koa-swig');
const co = require('co');
const config = require('./config');
const { initController } = require('./controllers');
const static = require('koa-static');

const app = new koa();

app.context.render = co.wrap(render({
    root: config.renderDir,
    autoescape: true,
    cache: 'memory',
    ext: 'html'
}));

initController(app)
app.use(static(config.staticDir))

const { port } = config;
app.listen(port, ()=> {
    console.log(config)
    console.log(`Server is running on port ${port}`);
});