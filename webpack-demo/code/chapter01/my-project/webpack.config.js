'use strict';

const path = require('path');

module.exports = {
    entry: {
        'index': './src/index.js',
        'search': './src/search.js'
    }, // 入口
    output: {   // 出口
        path: path.join(__dirname, 'dist'), // 出口路径
        filename: '[name].js'   // 出口文件
    },
    mode: 'production'  // 环境
};
