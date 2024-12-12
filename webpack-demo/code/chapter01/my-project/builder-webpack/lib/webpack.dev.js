const path = require('path');
const merge = require('webpack-merge');
const webpack = require('webpack');
const baseConfig = require('./webpack.base');
/**
 * 代码热更新
 * sourceMap: 用于调试
*/
const devConfig = {
  mode: 'development',
  // 热更新
  devServer: {
    hot: true,
    contentBase: path.join(__dirname, 'dist'), // 指定根目录
    stats: 'errors-only',
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
  ],
  devtool: 'cheap-source-map',
};
module.exports = merge(baseConfig, devConfig);
