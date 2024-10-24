const express = require('express');
const app = express();
const { init } = require("@cloudbase/js-sdk");

const tcb = init({
    env: 'yujiecloud-0gh13rpx1fe716a3',
})
app.use(express.json());
app.use(express.urlencoded());

app.post('/create', (req, res) => {
    const { url, slug } = req.body;
    console.log(req.body);
    res.send({ url, slug, date: Date.now() });
});

module.exports = app;
