const Controller = require('./Controller')
class IndexController extends Controller {
    async actionIndex(ctx) {
        ctx.body = 'hi, koa2!';
    }
}

module.exports = IndexController;