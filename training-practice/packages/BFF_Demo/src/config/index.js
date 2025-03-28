const {join} = require('path')

let config = {
    port: 3000,
    renderDir: join(__dirname, '../views'),
    staticDir: join(__dirname, '../assets')
}
console.log(process.env.NODE_ENV)
if (process.env.NODE_ENV === 'production') {
    const prodConfig = {
        port: 4000
    }
    config = {...config, ...prodConfig}
} else if (process.env.NODE_ENV === 'development') {
    const devConfig = {
        port: 3000
    }
    config = {...config, ...devConfig}
}

module.exports = config