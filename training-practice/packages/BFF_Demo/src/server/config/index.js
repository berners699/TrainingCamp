const {join} = require('path')

let config = {
    renderDir: join(__dirname, '../views'),
    staticDir: join(__dirname, '../assets'),
    whiteList: ['/', '/api']
}
console.log(process.env.NODE_ENV)
if (process.env.NODE_ENV === 'production') {
    const prodConfig = {
        port: 4001
    }
    config = {...config, ...prodConfig}
} else if (process.env.NODE_ENV === 'development') {
    const devConfig = {
        port: 3001
    }
    config = {...config, ...devConfig}
}

module.exports = config