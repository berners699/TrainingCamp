const express = require('express')
const path = require('path')
const app = express()

const port = 3001
const IndexRouter = require('./route2/index.js')
const RegsitryRouter = require('./route2/registry.js')
// 配置静态资源
app.use(express.static(path.join(__dirname, 'public')))
app.use('/static', express.static('static'))
// 配置解析post参数的 -内置-form表单形式
app.use(express.urlencoded({ extended: false}))
// post 参数，json格式
app.use(express.json())

// 应用级别
app.use(function(req, res,next) {
  console.log('验证token');
  next()
})

// 应用级别
app.use('/', IndexRouter)
app.use('/api', IndexRouter)
app.use('/list', (req, res)=> {
  res.send(['111','222','333'])
})
app.use('/rgs', RegsitryRouter)

// 错误中间件
app.use((req, res)=> {
  res.status(404).send('丢了')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})