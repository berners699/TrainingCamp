const path = require('path');
const HtmlWebpackPlugin= require('html-webpack-plugin');

let webpackConfig = {
  mode: 'development', //开发模式
  devtool: 'cheap-module-eval-source-map',//用来调试打包后的代码
  entry: { index: './src/index.js' },
  resolve: {
    extensions: ['.js'],//模块扩展名
    alias: {
      'src': path.resolve(__dirname, 'src') //别名
    }
  },
  module: {
    rules: [ //解析规则
      {
        test: /\.js$/,
        use: ['babel-loader'],
        include: path.join(__dirname, 'src'),
        exclude: path.join(__dirname, 'node_modules')
      }
    ]
  },
  output: { //输出
    path: path.resolve(__dirname,`dist`),
    filename: '[name].js',
    chunkFilename: '[id].[hash:7].js'
  },
  devServer:{
    contentBase:path.resolve(__dirname, 'dist'),
    port:9000
  },
  plugins: [ //插件
    new HtmlWebpackPlugin({
      template:'./src/index.html',
      inject:'head'
    })
  ]
}

module.exports = webpackConfig
