const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login', (req, res) => {
    res.send('login page!')
  })

  app.get('/home', (req, res) => {
    res.send(`
        <html>
            <h1>home page</h1>
        </html>
    `)
  })
  app.get('/name', (req, res) => {
    res.send({
        'name': 'xiaoming',
        'age': 100
    })
  })
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})