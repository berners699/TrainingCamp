const loaderUtils = require('loader-utils');
const fs = require('fs');
const path = require('path');

module.exports = function(source) {
    // 参数获取
    const { name } = loaderUtils.getOptions(this);

    // 获取占位符的值
    const url = loaderUtils.interpolateName(this, "[name].[ext]", {
        source,
    });

    console.log(url);
    this.emitFile(path.join(__dirname, url), source);
    // loader 缓存默认开启，可以在下面缓存
    this.cacheable(false);
    const callback = this.async();
    console.log('name', name);

    fs.readFile(path.join(__dirname, './async.txt'), 'utf-8', (err, data) => {
        if (err) {
            callback(err, '');
        }
        callback(null, data);
    });

}