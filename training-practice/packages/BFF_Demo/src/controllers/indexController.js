const Controller = require('./Controller')
class IndexController extends Controller {
    async actionIndex(ctx) {
        // ctx.body = 'hi, koa2!';
        await ctx.render('index', {
            message: 'hello, koa swig!'
        });
    }
}

module.exports = IndexController;