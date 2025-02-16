const path = require('path');
const webpackMerge = require('webpack-merge').default;
const { VueLoaderPlugin } = require('vue-loader/dist/index')

const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const baseConfig = {
    mode: process.env.NODE_ENV,
    entry: {
        'index': path.join(__dirname, 'src/index.js'),
    },
    output: {
        path: path.join(__dirname, 'dist'),
        filename: '[name].js',
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                use: [
                    'vue-loader'
                ]
            },
            {

                test: /\.(css|less)$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                ]
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            }
        ]
    },
    plugins: [
        new VueLoaderPlugin(),
        new MiniCssExtractPlugin({
            filename: '[name].css'
        })
    ],
    externals: {
        'vue': 'window.Vue'
    }
}
let config = {};
if (process.env.NODE_ENV === 'development') {
    config = webpackMerge(baseConfig, {
        devtool: 'inline-cheap-module-source-map',
        plugins: [
            new HtmlWebpackPlugin({
                title: 'Hello Vue',
                filename: 'index.html',
                template: './index.html',
                minify: false,
                inject: false,
                templateParameters: {
                    publicPath: path.join(__dirname),
                    js: [
                        './node_modules/vue/dist/vue.runtime.global.js',
                        './index.js'
                    ],
                    css: [
                        './index.css'
                    ]
                }
            })
        ],
        devServer: {
            static: {
                directory: path.join(__dirname),
            },
            compress: true,
            port: 6001,
            hot: false,
            compress: false,
        }
    })
} else {
    config = webpackMerge(baseConfig, {
        plugins: [
            new HtmlWebpackPlugin({
                title: 'Hello Vue',
                filename: 'index.html',
                template: './index.html',
                minify: false,
                inject: false,
                templateParameters: {
                    publicPath: path.join(__dirname),
                    js: [
                        'https://unpkg.com/vue@3.5.13/dist/vue.runtime.global.js',
                        './index.js'
                    ],
                    css: [
                        './index.css'
                    ]
                }
            })
        ],
        optimization: {
            minimizer: [
                new TerserPlugin({}),
                new CssMinimizerPlugin({}),
            ]
        }
    })
}
module.exports = config;
