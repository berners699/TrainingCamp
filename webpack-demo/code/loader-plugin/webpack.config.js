
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const webpack = require('webpack');
module.exports =  {
    context: path.join(__dirname, 'src'),
    entry: {
        'app': './index.js',
        // 'vendor': ['less']
        // 'pageOne': './src/pageOne/index.js',
        // 'pageTwo': './src/pageTwo/index.js',
        // 'pageThree': './src/pageThree/index.js'
    },
    module: {
        rules: [
            {
            test: /\.js$/,
            exclude: /node_modules/,
            use: [{
                loader: path.join(__dirname, 'loaders/force-strict-loader'),
                options: {
                    sourceMap: true
                }
            }, 'babel-loader']
        },
         {
            test: /\.css$/,
            // use: [path.join(__dirname, 'loaders/style-loader')],
            use: [
                {
                    loader: MiniCssExtractPlugin.loader,
                    options: {
                        publicPath: './asyncSS/' // 异步css的加载路径
                    }
                },
                'css-loader'
            ]
        }, {
            test: /\.less$/,
            //resource: {
            //use: [path.join(__dirname, 'loaders/style-loader'), path.join(__dirname, 'loaders/less-loader')],
            use: [
                {
                    loader: MiniCssExtractPlugin.loader,
                    options: {
                        publicPath: './asyncLess/' // 异步css的加载路径
                    }
                },
                {
                    loader: 'css-loader',
                    options: {
                        sourceMap: true
                    }
                },
                {
                    loader: 'less-loader',
                    options: {
                        sourceMap: true
                    } 
                }
            ]
            //},
            // issuer: {
            //     test: /\.js$/,
            //     exclude: /node_modules/
            // }
        }, {
            test: /\.scss$/,
            use: [
                {
                    loader: MiniCssExtractPlugin.loader,
                    options: {
                        publicPath: './asyncScss/' // 异步css的加载路径
                    }
                }, {
                loader: 'css-loader',
                options: {
                    sourceMap: true
                }
            }, 
            'postcss-loader',
            {
                loader: 'sass-loader',
                options: {
                    sourceMap: true
                }
            }]
        },{
            test: /\.ts$/,
            use: 'ts-loader'
        }, {
            test: /\.html$/,
            use: 'html-loader'
        }, {
            test: /\.handlebars$/,
            use: 'handlebars-loader'
        }, 
        // {
        //     test: /\.(png|jpg|gif)$/,
        //     use: {
        //         loader: 'file-loader',
        //         // options: {
        //         //     name: '[name]-[hash:6].[ext]',
        //         //     publicPath: './public/images'
        //         // }
                
        //     },
        //     type: 'asset/resource'
        // }
        {
            test: /\.(png|jpg|gif)$/,
            use: {
                loader: 'url-loader',
                options: {
                    limit: 2,
                    name: '[contenthash:6].[ext]'
                }
            }
        }
    ]
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: '[name].css', //同步加载的CSS资源名
            chunkFilename: '[id].css'//异步加载的CSS资源名
        }),
        new webpack.ProgressPlugin(),
        new HtmlWebpackPlugin('./dist/index.html')
    ],
    // optimization: {
    //     splitChunks: {
    //         chunks: 'async',
    //         minSize: 20000,
    //         minRemainingSize: 0,
    //         minChunks: 1,
    //         maxAsyncRequests: 30,
    //         maxInitialRequests: 30,
    //         enforceSizeThreshold: 50000,
    //         cacheGroups: {
    //             defaultVendors: {
    //                 test: /[\\/]node_modules[\\/]/,
    //                 priority: -10,
    //                 reuseExistingChunk: true,
    //             },
    //             default: {
    //                 minChunks: 2,
    //                 priority: -20,
    //                 reuseExistingChunk: true,
    //             },
    //         },
    //     },
    // },
    output: {
        'filename': '[name].js',
        'path': path.join(__dirname, 'dist')
    
    },
    mode: 'development',
    devServer: {
        static: './public',
        port: '19000',
        open: true,
        hot: true
    }

}