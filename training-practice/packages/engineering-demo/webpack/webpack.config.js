const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    entry: './index.js',
    // output: {
    //     path: __dirname,
    //     filename: 'bundle.js'
    // },
    mode: 'development',
    module: {
        rules: [
            {
                test: /\.txt$/,
                exclude: /node_modules/,
                use: 'raw-loader'
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: 'index.html'
        })
    ]
}