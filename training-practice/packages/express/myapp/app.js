var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
// 设置模板引擎为ejs，并指定存放模板的目录位置。
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
// 设置日志格式，此处为开发模式下的日志格式。
app.use(logger('dev'));
// 解析请求体，支持json和urlencoded格式的请求体。
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// 设置cookie解析中间件。
app.use(cookieParser());
// 设置public为静态资源目录，即存放静态资源的文件夹位置。
app.use(express.static(path.join(__dirname, 'public')));
// 设置路由中间件，将请求转发到对应的路由处理函数。
app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  // 添加数据到res.locals对象，以便在模板中使用。
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  // 渲染错误页面，并设置状态码。
  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
