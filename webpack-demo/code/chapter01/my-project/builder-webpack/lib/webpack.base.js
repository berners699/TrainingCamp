'use strict';

const global = require('glob');
const path = require('path');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const FirendlyErrorsWebpackPlugin = require('friendly-errors-webpack-plugin');
/**
 * 基础配置
 * @param {*Object} webpackConfig 
 * 
 * 资源解析：解析ES6、解析React、解析CSS、解析Less、解析图片、解析字体
 * 样式增强：CSS前缀补齐、CSSpx转换成rem
 * 目录清理
 * 多页面打包
 * 命令行信息显示优化
 * 错误捕获和处理
 * CSS提取
*/
const setMPA = () => {
    const entry = {};
    const htmlWebpackPlugins = [];
    const entryFiles = global.sync(path.join(__dirname, './src/*/index.js'));
    Object.keys(entryFiles).forEach(index => {
        const entryFile = entryFiles[index];
        const match = entryFile.match(/src\/(.*)\/index\.js/);
        // console.log('---match---', match)
        const pageName = match && match[1];
        entry[pageName] = entryFile;
        htmlWebpackPlugins.push(
            new HtmlWebpackPlugin({
                template: path.join(__dirname, `src/${pageName}/index.html`),
                filename: `${pageName}.html`,
                chunks: ['verdors', 'commons', pageName],
                inject: true,
                minify: {
                    html5: true,
                    collapseWhitespace: true,
                    preserveLineBreaks: false,
                    minifyCSS: true,
                    minifyJS: true,
                    removeComments: false
                }
            }) 
        )
    })
    return {
        entry,
        htmlWebpackPlugins
    }
}
const { entry, htmlWebpackPlugins } = setMPA();
modules.exports = {
    entry, // 多页面入口
    output: {   // 多页面出口
        path: path.join(__dirname, 'dist'), // 出口路径
        filename: '[name]_[chunkhash:8].js'   // 出口文件
    },
    // 资源解析
    module: {
        rules: [
            {
                test: /\.js$/,//解析es6
                use: 'babel-loader',
                // use: ['babel-loader', 'eslint-loader']
            },{
                test: /\.less$/,
                use: [
                    MiniCssExtractPlugin.loader, //css提取
                    'css-loader',//解析css
                    'less-loader',//解析less
                    {
                        loader: 'postcss-loader',
                        options: {
                            plugins: () => [
                                require('autoprefixer')({ // css前缀补齐
                                    browsers: ['last 2 versions', '> 1%', 'ios 7']
                                })
                            ]
                        }
                    }, {
                        loader: 'px2rem-loader', // px转换成rem
                        options: {
                            remUnit: 75, // 1rem=75px
                            remPrecision: 8  // 小数点后保留的位数
                        }
                    }
                ]
            }, {
                test: /\.(png|jpg)$/, // 解析图片，hash指纹
                use: {
                    loader: 'file-loader',
                    options: {
                        name: '[name]_[hash:8].[ext]'
                    }
                }
            }, {
                test: /\.(woff|woff2|eot|ttf|otf)$/, //解析字体，hash指纹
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
        new MiniCssExtractPlugin({// css提取，hash指纹
            filename: '[name]_[contenthash:8].css'
        }),
        new CleanWebpackPlugin(), //目录清理
        new FirendlyErrorsWebpackPlugin(), // 命令行信息显示优化
        function() {// 错误捕获和处理
            this.hooks.done.tap('done', (stats) => {
                if (stats.compilation.errors && stats.compilation.errors.length && process.argv.indexOf('--watch') == -1)
                {
                    console.log('build error');
                    process.exit(1);
                }
            })
        },
    ].concat(htmlWebpackPlugins)// html文件生成
}