'use strict';

const path = require('path');

module.exports = {
    entry: {
        'index': './src/index.js',
        'search': './src/search.js',
        'reac': './src/reac.js'
    }, // 入口
    output: {   // 出口
        path: path.join(__dirname, 'dist'), // 出口路径
        filename: '[name].js'   // 出口文件
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                use: 'babel-loader'
            },{
                test: /\.less$/,
                use: [
                    'style-loader',
                    'css-loader',
                    'less-loader'
                ]
            }, {
                test: /\.(png|jpg)$/,
                use: {
                    loader: 'url-loader',
                    options: {
                        limit: 10240
                    }
                }
            }, {
                test: /\.(woff|woff2|eot|ttf|otf)$/,
                use: 'file-loader'
            }
        ]
    },
    mode: 'production'  // 环境
};
