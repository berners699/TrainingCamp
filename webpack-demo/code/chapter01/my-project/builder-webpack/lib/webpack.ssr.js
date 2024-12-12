const merge = require('webpack-merge');
const baseConfig = require('./webpack.base');
const OptimizeCssAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const HtmlWebpackExternalsPlugin = require('html-webpack-externals-plugin');
/**
 * output 的 libraryTarget 配置为 umd，所以打包出来的文件会带有 __webpack_require__ 等方法
 * css解析 ignore
 * 
*/
const ssrConfig = {
    mode: 'production',
    module: {
        rules: [
            {
                test: /\.less$/,
                use: 'ignore-loader'
            }, {
                test: /\.css$/,
                use: 'ignore-loader'
            }
        ]
    },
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
modules.exports = merge(baseConfig, ssrConfig);
