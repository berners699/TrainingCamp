const { SyncHook, AsyncSeriesHook } = require('tapable');

class Car {
    constructor() {
        this.hooks = {
            accelerate: new SyncHook(['newSpeed']),
            brake: new SyncHook(),
            calculateRoutes: new AsyncSeriesHook(['source', 'target', 'routesList'])
        }
    }
}
const myCar = new Car();

// 绑定同步钩子
myCar.hooks.brake.tap('WarningLampPlugin', ()=> console.log('brake'))
// 绑定同步钩子，并传参
myCar.hooks.accelerate.tap('LoggerPlugin', (newSpeed) => console.log(`new speed is ${newSpeed}`))
// 绑定一个异步promise钩子
myCar.hooks.calculateRoutes.tapPromise('RoutePlugin', (source, target) => {
    return new Promise((resolve) => {
        setTimeout(()=>{
            console.log('routes calculated', source, target)
            resolve()
        }, 1000)
    })
});

// 触发钩子
myCar.hooks.brake.call();
myCar.hooks.accelerate.call(250);
myCar.hooks.calculateRoutes.promise({source: 'A', target: 'B'}).then(()=> console.log('done'))

module.exports = Car;
