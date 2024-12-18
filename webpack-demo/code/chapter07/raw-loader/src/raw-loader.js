const loaderUtils = require('loader-utils');
const fs = require('fs');
const path = require('path');

module.exports = function(source) {
    // 获取到loader调用时传递的参数
    const { name } = loaderUtils.getOptions(this);

    // 获取占位符的值
    const url = loaderUtils.interpolateName(this, "[name].[ext]", {
        source,
    });

    console.log(url);
    console.log('----mizimize---', this.mizimize)
    this.emitFile(path.join(__dirname, url), source);
    
    // 关闭启用缓存
    // this.cacheable(false);
    // 异步调用
    // const callback = this.async();
    // console.log('name', name);

    const json = JSON.stringify(source)
        .replace('foo', '')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

    // fs.readFile(path.join(__dirname, './async.txt'), 'utf-8', (err, data) => {
    //     if (err) {
    //         callback(err, '');
    //     }
    //     callback(null, data);
    // });
    // 
    // 抛出异常
    // throw new Error('Error');

    const pat = `__webpack_public_path__ + ${JSON.stringify(url)}`

    return `export default ${json}`;
    // 通过第一个参数抛出异常，无异常第一个参数为null, 后面可以返回多个参数
    // this.callback(null, json, 2, 3, 4);



}