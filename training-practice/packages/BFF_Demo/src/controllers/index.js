const Router = require('@koa/router');

const IndexController = require('./indexController');
const ApiController = require('./ApiController');
const router = new Router();

const indexController = new IndexController();
const apiController = new ApiController();

function initController(app) {
    router.get('/', indexController.actionIndex);
    router.get('/api/getBookList', apiController.actionBookList)

    app.use(router.routes()).use(router.allowedMethods());
}

module.exports = { initController };

