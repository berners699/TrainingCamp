const { SyncHook, AsyncSeriesHook } = require('tapable');

class Compiler {
    constructor() {
        this.hooks = {
            accelerate: new SyncHook(['newSpeed']),
            brake: new SyncHook(),
            calculateRoutes: new AsyncSeriesHook(['source', 'target', 'routesList'])
        }
    }
    run() {
        this.accelerate(10)
        this.break()
        this.calculateRoutes('Async', 'hook', 'demo')
    }
    accelerate(newSpeed) {
        this.hooks.accelerate.call(newSpeed)
    }
    break() {
        this.hooks.brake.call()
    }
    calculateRoutes() {
        this.hooks.calculateRoutes.promise(...arguments).then(() => console.log('done', arguments))
    }
}

module.exports = Compiler;
