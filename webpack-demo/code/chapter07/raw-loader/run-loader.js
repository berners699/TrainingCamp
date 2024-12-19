const { runLoaders } = require('loader-runner');
const fs = require('fs');
const path = require('path');

runLoaders({
    // 静态资源的绝对路径
    resource: path.join(__dirname, './src/demo.txt'),
    // 多个loader数组
    loaders: [
        {
            loader: path.join(__dirname, './src/async-raw-loader.js'),
            options: {
                name: 'test'
            }
        }
    ],
    // 额外上下文参数
    context: {
        mizimize: true,
        emitFile: (e, f, n) => {
            console.log('emitFile', e, f, n);
        }
    },
    // 通过什么方式查询 resource
    readResource: fs.readFile.bind(fs)
}, (err, result) => {
    // result.result: Buffer | String
    // result.resourceBuffer: Buffer
    // result.cacheable: Boolean
    // result.fileDependencies: Array<string>
    // result.contextDependencies: Array<string>
    err ? console.log(err) : console.log(result);
    
});