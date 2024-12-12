const merge = require('webpack-merge');
const baseConfig = require('./webpack.base');
const OptimizeCssAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const HtmlWebpackExternalsPlugin = require('html-webpack-externals-plugin');
/**
 * 代码压缩
 * 文件指纹
 * tree shaking
 * scope hoisting
 * 速度优化，基础包cdn
 * 体积优化，代码分割
*/
const prodConfig = {
    mode: 'production',// tree shaking, scope hoisting

    plugins: [
        new OptimizeCssAssetsPlugin({ // 代码压缩
            assetNameRegExp: /\.css$/g,
            cssProcessor: require('cssnano')
        }),
        new HtmlWebpackExternalsPlugin({ // 公共资源包提取
            externals: [{
                module: 'react',
                entry: 'https://unpkg.com/react@18/umd/react.development.js',
                global: 'React'
            },
            {
                module: 'react-dom',
                entry: 'https://unpkg.com/react-dom@18/umd/react-dom.development.js',
                global: 'ReactDom'
            }]
        }),
    ],
    optimization: { //分离公共模块
        splitChunks: {
            minSize: 0,
            cacheGroups: {
                commons: {
                    name: 'commons',
                    chunks: 'all',
                    minChunks: 2
                }
            }
        }
    }
};
modules.exports = merge(baseConfig, prodConfig);
