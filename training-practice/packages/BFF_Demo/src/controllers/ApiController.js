const Controller = require('./Controller');
class ApiController extends Controller {
    actionBookList(ctx) {
        ctx.body = {
            code: 0,
            data: [
                {
                    id: 1,
                    name: 'book1'
                }, {
                    id: 2,
                    name: 'book2'
                }
            ]
        }
    }
}

module.exports = ApiController;