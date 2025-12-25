const path = require("path");
const { VueLoaderPlugin } = require("vue-loader");
const MiniCssExtractPluginn = require("mini-css-extract-plugin");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const webpackMerge = require("webpack-merge").default;
let config = {};
console.log('---process.env.NODE_ENV---', process.env.NODE_ENV)
const baseConfig = {
    mode: process.env.NODE_ENV,
    entry: {
        index: path.join(__dirname, 'src/index.js')
    },
    output: {
        path: path.join(__dirname, 'webpack-dist'),
        filename: '[name].js'
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                use: 'vue-loader'
            },
            {
                test: /\.css$/,
                use: [MiniCssExtractPluginn.loader, "css-loader"]
            }
        ]
    },
    plugins: [
        new VueLoaderPlugin(),
        new MiniCssExtractPluginn({
            filename: '[name].css'
        }),
        new HtmlWebpackPlugin({
            title: 'webpack compile vue3',
            filename: 'index.html',
            template: './index.html',
            minify: false,
            inject: false,
            templateParameters: {
                publicPath: path.join(__dirname),
                js: [
                    '../../../node_modules/vue/dist/vue.global.js',
                    './dist/index.js'
                ],
                css: [
                    './dist/index.css'
                ]
            }
        })
    ],
    externals: {
        vue: 'window.Vue'
    }
}
const devConfig = {
    devtool: "inline-cheap-module-source-map",
    devServer: {
        static: {
            directory: path.join(__dirname)
        },
        compress: true,
        port: 6001,
        hot: true,
        open: true,
        client: {
            overlay: false
        }
    }
};
const prodConfig = {
    optimization: {
        minimizer: [
            new TerserPlugin({}),
            new CssMinimizerPlugin({})
        ]
    }
};
if (process.env.NODE_ENV === 'development') {
    config = webpackMerge(baseConfig, devConfig);
} else {
    config = webpackMerge(baseConfig, prodConfig);
}
module.exports = config;
