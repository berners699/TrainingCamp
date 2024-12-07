'use strict';

const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    entry: {
        'index': './src/index.js',
        'search': './src/search.js',
        'reac': './src/reac.js'
    }, // 入口
    output: {   // 出口
        path: path.join(__dirname, 'dist'), // 出口路径
        filename: '[name]_[chunkhash:8].js'   // 出口文件
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                use: 'babel-loader'
            },{
                test: /\.less$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'less-loader'
                ]
            }, {
                test: /\.(png|jpg)$/,
                use: {
                    loader: 'file-loader',
                    options: {
                        name: '[name]_[hash:8].[ext]'
                    }
                }
            }, {
                test: /\.(woff|woff2|eot|ttf|otf)$/,
                use: {
                    loader: 'file-loader',
                    options: {
                        name: '[name]_[hash:8].[ext]'
                    }
                }
            }
        ]
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: '[name]_[contenthash:8].css'
        })
    ],
    // 文件监听
    watch: true,
    watchOptions: {
        ignored: /node_modules/,
        poll: 10,
        aggregateTimeout: 300
    },
    mode: 'production'  // 环境
};
