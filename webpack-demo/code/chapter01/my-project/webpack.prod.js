'use strict';

const path = require('path');
const glob = require('glob');
const webpack = require('webpack');
const SpeedMeasureWebpackPlugin = require('speed-measure-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const OptimizeCssAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const HtmlWebpackExternalsPlugin = require('html-webpack-externals-plugin');
const FirendlyErrorsWebpackPlugin = require('friendly-errors-webpack-plugin');
const BundleAnalyzerPluginPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const HappyPack = require('happypack');
const ParallelUglifyPlugin = require('webpack-parallel-uglify-plugin');
const uglifyjsWebpackPlugin = require('uglifyjs-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const HardSourceWebpackPlugin = require('hard-source-webpack-plugin');
const PurgecssPlugin = require('purgecss-webpack-plugin');
const smp = new SpeedMeasureWebpackPlugin();

const setMPA = () => {
    const entry = {};
    const htmlWebpackPlugins = [];
    const entryFiles = glob.sync(path.join(__dirname, './src/*/index.js'));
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
module.exports = {
    entry, // 入口
    output: {   // 出口
        path: path.join(__dirname, 'dist'), // 出口路径
        filename: '[name]_[chunkhash:8].js'   // 出口文件
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                include: path.resolve(__dirname, 'src'), // 只解析src目录下的js文件
                // use: [
                //     // {
                //     //     loader: 'thread-loader',
                //     //     options: {
                //     //         workers: 3
                //     //     }
                //     // },
                //     'babel-loader'
                // ],
                // use: ['babel-loader', 'eslint-loader']
                use: [ 'happypack/loader' ]
            },{
                test: /\.less$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'less-loader',
                    {
                        loader: 'postcss-loader',
                        options: {
                            plugins: () => [
                                require('autoprefixer')({
                                    browsers: ['last 2 versions', '> 1%', 'ios 7']
                                })
                            ]
                        }
                    }, {
                        loader: 'px2rem-loader',
                        options: {
                            remUnit: 75, // 1rem=75px
                            remPrecision: 8  // 小数点后保留的位数
                        }
                    }
                ]
            }, {
                test: /\.(png|jpg)$/,
                use: [{
                    loader: 'file-loader',
                    options: {
                        name: '[name]_[hash:8].[ext]'
                    }
                }, {
                    loader: 'image-webpack-loader',
                    options: {
                        mozjpeg: {
                            progressive: true,
                            quality: 65
                        },
                        optipng: {
                            enabled: false,
                        },
                        pngquant: {
                            quality: '65-90',
                            speed: 4
                        },
                        gifsicle: {
                            interlaced: false,
                        },
                    }
                }]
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
        }),
        new OptimizeCssAssetsPlugin({
            assetNameRegExp: /\.css$/g,
            cssProcessor: require('cssnano')
        }),
        // new HtmlWebpackExternalsPlugin({
        //     externals: [{
        //         module: 'react',
        //         entry: 'https://unpkg.com/react@18/umd/react.development.js',
        //         global: 'React'
        //     },
        //     {
        //         module: 'react-dom',
        //         entry: 'https://unpkg.com/react-dom@18/umd/react-dom.development.js',
        //         global: 'ReactDom'
        //     }]
        // }),
        new CleanWebpackPlugin(),
        // new FirendlyErrorsWebpackPlugin(),
        function() {
            this.hooks.done.tap('done', (stats) => {
                if (stats.compilation.errors && stats.compilation.errors.length && process.argv.indexOf('--watch') == -1)
                {
                    console.log('build error');
                    process.exit(1);
                }
            })
        },
        // new BundleAnalyzerPluginPlugin(),
        new HappyPack({
            loaders: ['babel-loader?cacheDirectory=true'] // 开启babel缓存
        }),
        // new ParallelUglifyPlugin({
        //     uglifyJS: {
        //         output: {
        //             beautify: false, // 最紧凑的输出
        //             comments: false, // 删除所有注释，会清除，在某些脚本内不兼容
        //         },
        //         compress: {
        //             warnings: false,
        //             drop_console: true,
        //             collapse_vars: true,
        //             reduce_vars: true,
        //         }
        //     }
        // }),
        // new uglifyjsWebpackPlugin({
        //     parallel: true,
        //     uglifyOptions: {
        //         parse: {},
        //         compress: {},
        //         mangle: true, // 去掉console
        //         output: null,
        //         warnings: false,
        //         toplevel: false,
        //         ieB: false,
        //         keep_fnames: false,
        //         nameCache: null, // or specify it if you want to cache more things
        //     }
        // })
        new webpack.DllReferencePlugin({
            manifest: require('./build/library/library.json')
        }),
        new HardSourceWebpackPlugin(),
        new PurgecssPlugin({
            // 插件路径需要是一个绝对路径，如果需要支持多个目录需要给paths传递一个数组，
            paths: glob.sync(`${path.join(__dirname, 'src')}/**/*`, { nodir: true })
        })
    ].concat(htmlWebpackPlugins),
    optimization: { //分离公共模块
        // splitChunks: {
        //     minSize: 0,
        //     cacheGroups: {
        //         commons: {
        //             name: 'commons',
        //             chunks: 'all',
        //             minChunks: 2
        //         }
        //     }
        // },
        // splitChunks: {
        //     cacheGroups: {
        //         commons: {
        //             test: /(react|react-dom)/,
        //             name: 'verdors',
        //             chunks: 'all'
        //         }
        //     }
        // },
        // minimizer: [
        //     new TerserPlugin({
        //         parallel: 4
        //     })
        // ]
    },
    resolve: {
        alias: {
            react: path.resolve(__dirname, 'node_modules/react/umd/react.development.js'),
            'react-dom': path.resolve(__dirname, 'node_modules/react-dom/umd/react-dom.development.js')
        },
        extensions: ['.js'],
        mainFields: ['main']
    },
    mode: 'production',
    // stats: 'errors-only'
    // devtool: 'source-map'
};





