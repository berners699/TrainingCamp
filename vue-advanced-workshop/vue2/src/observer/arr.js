// 重写数组
//1、获取原来的数组方法
let oldArrayProtoMethods = Array.prototype;
//2、继承
export let ArrayMethods = Object.create(oldArrayProtoMethods);
//3、劫持
let methods = ["push", "pop", "unshift", "shift", "splice"];
methods.forEach((method) => {
  ArrayMethods[method] = function (...args) {
    console.log("----劫持数组----");
    const result = oldArrayProtoMethods[method].apply(this, args);
    return result;
  };
});
