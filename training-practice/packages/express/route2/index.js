const express = require('express')
const router = express.Router()

// 路由级别
router.get('/', (req, res)=> {
  res.send('首页')
})

router.get('/home', (req, res)=> {
  res.send('home')
})

router.get('/login', (req, res)=>{
  console.log(req.query)
  res.send(req.query)
})

router.get('/swiper', (req, res)=>{
  res.send('swiper')
})

router.get('/slide', (req, res)=>{
  res.send('slide')
})


module.exports = router;
