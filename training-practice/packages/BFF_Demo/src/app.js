const koa = require('koa');
const app = new koa();
const config = require('./config');
const { initController } = require('./controllers');

initController(app)

const { port } = config;
app.listen(port, ()=> {
    console.log(config)
    console.log(`Server is running on port ${port}`);
});