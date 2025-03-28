let config = {
    port: 3000
}
console.log(process.env.NODE_ENV)
if (process.env.NODE_ENV === 'production') {
    const prodConfig = {
        port: 4000
    }
    config = prodConfig
} else if (process.env.NODE_ENV === 'development') {
    const devConfig = {
        port: 3000
    }
    config = devConfig
}

module.exports = config