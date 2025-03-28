const koa = require('koa');

const config = require('./config');
const initController = require('./controllers');
const initRender = require('./utils/render');
const initMiddleware = require('./middlewares');
const initLogger = require('./utils/log');
const app = new koa();

initRender(app)
initMiddleware(app)
initController(app)
initLogger(app)

const { port } = config;
app.listen(port, ()=> {
    console.log(config)
    console.log(`Server is running on port ${port}`);
});
