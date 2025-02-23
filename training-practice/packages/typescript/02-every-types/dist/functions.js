"use strict";
function greeter(fn) {
    fn('Hello, World! ');
}
function printToConsole(s) {
    console.log(s);
}
greeter(printToConsole);
function doSomething2(fn) {
    console.log(fn.description + ' returned ' + fn(6));
}
function fn1(n) {
    console.log(n);
    return true;
}
fn1.description = 'hello';
doSomething2(fn1);
// 构造签名
class Ctor {
    constructor(s) {
        this.s = s;
    }
}
function fn(ctor) {
    return new ctor('hello world22');
}
const f = fn(Ctor);
console.log(f.s);
function fn2(date) {
    console.log(new date('2017-09-28').toDateString());
    console.log(date());
}
// 泛型函数
// function firstElement(arr: any[]) {
//     return '111';
// }
// firstElement([1, 2, 3])
// 改造
function firstElement(arr) {
    return arr[0];
}
firstElement([1, 2, 3]);
function identity(arg) {
    return arg;
}
let myIdentity = identity;
console.log(myIdentity('111'));
function map(arr, func) {
    return arr.map(func);
}
map([1, 2, 3], (n) => n * 2);
// 泛型的限制条件
function longest(a, b) {
    if (a.length >= b.length) {
        return a;
    }
    else {
        return b;
    }
}
const a = longest('helloee', 'world');
const b = longest([1, 2], [3, 4, 5]);
const c = longest({ length: 10 }, { length: 5 });
// 使用受限制
function minimumLength(obj, minimum) {
    if (obj.length >= minimum)
        return obj;
    // else return { length: minimum };
    else
        return obj;
}
console.log(minimumLength([1, 2, 3, 4], 5));
// 指定类型参数
function combine(arr1, arr2) {
    return arr1.concat(arr2);
}
console.log(combine([1, 2, 3, 1], [4, 5, 6]));
console.log(combine(['a', 'b', 'c'], [4, 5, 6]));
// 编写优秀通用函数的准则
// 函数参数下推
function firstElement1(arr) {
    return arr[0];
}
console.log(firstElement1([1, 2, 3]));
function firstElement2(arr) {
    return arr[0];
}
const a2 = firstElement1([1, 2, 3]);
const b4 = firstElement2([1, 2, 3]);
// 可选参数
function fn3(n = 100) {
    console.log(n.toFixed());
    console.log(n.toFixed(3));
}
fn3(123.56);
fn3(1);
// fn3() // 未提供n的自变量
fn3();
// 回调函数的可选参数
function myForEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        // callback(arr[i], i)
        callback(arr[i]);
    }
}
// myForEach([1, 2, 3], (a, i) => console.log(a, i))
myForEach([1, 2, 3], (a, i) => {
    // console.log(i.toFixed()) // 此处会报错，因为i是可选参数，所以在回调函数中永远不要写可选参数
});
function makeDate(mOrStamp, d, y) {
    if (d !== undefined && y !== undefined) {
        return new Date(y, mOrStamp, d);
    }
    else {
        return new Date(mOrStamp);
    }
}
const date1 = makeDate(1234567890);
const date2 = makeDate(5, 5, 5);
// const date3 = makeDate(5, 9); // 没有需要 2 参数的重载，但存在需要 1 或 3 参数的重载
// 前两个函数签名是重载，第三个函数签名是主实现签名
// 前两个函数重载是告诉如何调用，第三个实现才是我们真正的实现
// 而且在函数体里面是不能调用函数重载里面的参数的，但是实现函数体里面的参数一定要兼容重载的参数
console.log(date1.toUTCString());
console.log(date2.toUTCString());
