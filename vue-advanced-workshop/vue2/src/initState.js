import { observer } from "./observer/index";
export function initState(vm) {
  let opts = vm.$options;
  if (opts.props) {
    initProps();
  }
  if (opts.data) {
    initData(vm);
  }
  if (opts.watch) {
    initWatch();
  }
  if (opts.computed) {
    initComputed();
  }
  if (opts.methods) {
    initMethods();
  }
}
// 对props初始化
function initProps() {}
// 对data初始化
function initData(vm) {
  /*
    1、对象
    2、函数
    */
  let data = vm.$options.data;
  data = vm._data = typeof data === "function" ? data.call(vm) : data;
  // data数据进行劫持
  observer(data);
}
// 对watch初始化
function initWatch() {}
// 对computed初始化
function initComputed() {}
// 对metods初始化
function initMethods() {}
