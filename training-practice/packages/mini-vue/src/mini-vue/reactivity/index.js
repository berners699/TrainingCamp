// 当前的活动的副作用
let activeEffect;
export function effect(fn) {
    activeEffect = fn;
    fn(); // 执行副作用函数，收集依赖
}
// 接收需要做响应式处理的对象，
// 返回一个代理对象
export function reactive(obj) {
    return new Proxy(obj,
        {
            get(target, key) {

                const value = Reflect.get(target, key);
                // 收集依赖
                track(target, key);
                return value
            },
            set(target, key, value) {
                const result = Reflect.set(target, key, value);
                // 触发更新
                trigger(target, key);
                return result;
            },
            deleteProperty(target, key) {
                const result = Reflect.deleteProperty(target, key);
                trigger(target, key)
                return result;
            }
        }
    )
}

// 创建一个 map 保存依赖关系 {target: {key: [fn, fn]}}
const targetMap = new WeakMap();

function track(target, key) {
    if (activeEffect) {
        let depsMap = targetMap.get(target);
        if (!depsMap) {
            // 初始化
            depsMap = new Map();
            targetMap.set(target, depsMap);
        }
        let dep = depsMap.get(key);
        if (!dep) {
            // 初始化
            dep = new Set();
            depsMap.set(key, dep);
        }

        // 添加当前的激活的副作用
        dep.add(activeEffect);
    }
}
function trigger(target, key) {
    const depsMap = targetMap.get(target);
    if (depsMap) {
        const dep = depsMap.get(key);
        if (dep) {
            // 触发更新
            for (let effectFn of dep) {
                effectFn();
            }
        }
    }
}