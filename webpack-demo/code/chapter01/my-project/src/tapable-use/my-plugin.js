const Compiler = require("./Compiler");
class MyPlugin {
    constructor() {}
    apply(compiler) {
        // 绑定同步钩子
        compiler.hooks.brake.tap('WarningLampPlugin', ()=> console.log('brake'))
        // 绑定同步钩子，并传参
        compiler.hooks.accelerate.tap('LoggerPlugin', (newSpeed) => console.log(`new speed is ${newSpeed}`))
        // 绑定一个异步promise钩子
        compiler.hooks.calculateRoutes.tapPromise('RoutePlugin', (source, target, routesList) => {
            return new Promise((resolve) => {
                setTimeout(()=>{
                    console.log('routes calculated', source, target, routesList)
                    resolve()
                }, 1000)
            })
        });
    }
}
// 模拟插件执行
const myPlugin = new MyPlugin();
const options = {
    plugins: [myPlugin]
}
const compiler = new Compiler();
for(const plugin of options.plugins) {
    console.log('---类型----', typeof plugin)
    if (typeof plugin === 'function') {
        plugin.call(compiler, compiler)
    } else {
        plugin.apply(compiler);
    }
}
compiler.run();
