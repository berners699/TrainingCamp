const express = require('express')
const router = express.Router()

// 路由级别
router.get('/', (req, res)=> {
  res.send('首页')
})

router.get('/home', (req, res)=> {
  const list = ['首页', '商品列表', '购物车']
  const myt = "<b>我是加粗</b>"
  res.render('home', {list: list, myt: myt}) // 找views目录下的login.ejs文件
})
// 响应登录页面
router.get('/login', (req, res)=>{
  // 返回模板给前端
  // res.send('<b>abc</b>') // send片段 & json
  // res.json([1,2,3]) // 返回json格式数据

  res.render('login', {error: ''}) // 找views目录下的login.ejs文件

})
// 响应登录页面接口
router.post('/login', (req, res)=>{
  if (req.body.username === 'admin' && req.body.password === '123456') {
    // res.send('登录成功')
    // 重定向
    res.redirect('/home')
  } else {
    //res.send('登录失败')
    res.render('login', {error: '用户名密码不匹配'})
  }
})
router.get('/swiper', (req, res)=>{
  res.send('swiper')
})

router.get('/slide', (req, res)=>{
  res.send('slide')
})


module.exports = router;
