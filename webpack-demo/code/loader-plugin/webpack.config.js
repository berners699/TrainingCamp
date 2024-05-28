const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleMainfestPlugin = require('./plugins/ModuleMainfestPlugin');
module.exports =  {
    profile: true,
    mode: 'development',
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['./loaders/style-loader.js']
            }, {
                test: /\.less$/,
                use: ['./loaders/style-loader.js', './loaders/less-loader.js']
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            templateContent: `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>webpack app</title>
            </head>
            <body>
                <div id="app"></div>
                <h1> webpack app</h1>
            </body>
            </html>`
        }),
        new ModuleMainfestPlugin({
            outputDir: './dist',
            fileName: 'manifest.json'
        })
    ]

}