import koa from 'koa'

import config from './config'
import initController from './controllers'
import initRender from './utils/render'
import initMiddleware from './middlewares'
import initLogger from './utils/log'
const app = new koa();

initRender(app)
initMiddleware(app)
initController(app)
initLogger(app)

const { port } = config;
app.listen(port, () => {
    console.log(config)
    console.log(`Server is running on port ${port}`);
});
