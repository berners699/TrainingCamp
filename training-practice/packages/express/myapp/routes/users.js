var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  // 读取cookie信息
  console.log(req.cookies)
  // 设置cookie
  res.cookie('name', 'zhangsan');
  res.send('respond with a resource');
});

module.exports = router;
