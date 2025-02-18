"use strict";
// 基元类型
let str = 'Hello, world!';
let num = 100;
let bool = true;
// 数组类型
let arr = [1, 2, 3];
// arr = ['a']
let arr2 = [1, 2, 3];
arr2 = [];
// any类型
let obj = 'Hello';
obj = 100;
obj = {};
// obj.foo(); // js会报错，但是ts不会
// obj = null;
// obj = undefined;
// obj = () => {};
// obj = [];
// 函数
function greet(name) {
    console.log('hello, ' + name.toUpperCase() + '!!');
}
greet('xioaming');
function getFav() {
    return 23;
}
getFav();
const names = ['a', 'b', 'c'];
// ts 类型推断
names.forEach(name => {
    // 上下文推断出name的类型为string类型，所以可以调用string的方法
    name.toLocaleLowerCase();
    // name();
    console.log(name);
});
// 对象类型
function printCoord(pt) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
// printCoord({ x: 3, y: '11' });
printCoord({ x: 3, y: 10 });
function printName(obj) {
    var _a;
    console.log(obj.name);
    // console.log(obj.last.toLocaleLowerCase())
    // if (obj.last) {
    //     console.log(obj.last.toLocaleLowerCase())
    // }
    (_a = obj.last) === null || _a === void 0 ? void 0 : _a.toString();
}
printName({ name: 'xioaming' });
printName({ name: 'xioaming', last: '123' });
// printName({ name: 'xioaming', last: 123 });
// printName({ name: 'xioaming', type: 'student' });
function printId(id) {
    console.log(`Your ID is ${id}`);
    // console.log(id.toUpperCase())
    if (typeof id === 'string') {
        console.log(id.toUpperCase());
    }
    else if (typeof id === 'number') {
        console.log(id);
    }
}
printId(100);
printId('123');
// printId({ id: 100 });
function welcomePeople(x) {
    // console.log('helo, ' + x.join(', '));
    if (Array.isArray(x)) {
        console.log('helo, ' + x.join(', '));
    }
    else {
        console.log(`Hello, ${x}`);
    }
}
welcomePeople(['xioaming', 'xiaohong']);
welcomePeople('xioaming');
// welcomePeople(100);
function getFristThree(x) {
    return arr.slice(0, 3);
}
// getFristThree(['a', 'b', 'c'])
getFristThree('abcdefg');
getFristThree([1, 2, 3]);
function printCoord2(pt) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
printCoord2({ x: 3, y: 10 });
function printId2(id) {
    console.log(`Your ID is ${id}`);
}
printId2(100);
printId2('123');
function sanitizedInput(str) {
    return str.toUpperCase();
}
function printCoord3(pt) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
printCoord3({ x: 3, y: 10 });
// const dog: Dog = { name: 'dog' };
const dog = { name: 'dog', breed: 'dog' };
const dog2 = { name: 'dog', breed: 'dog' };
// const aaa: Animal3 = { name: 'dog' };
const aaa = { name: 'dog', title: 'dog' };
// 类型创建冲突
// type Animal4 = {
//     name: string;
// }
// type Animal4 = { title: string; };
// 类型断言
const myCanvas = document.getElementById('main_canvas');
console.log(myCanvas);
const myCanvas2 = document.getElementById('main_canvas');
// const x = 'hello' as number;
const x = 'hello';
// 文字类型
let testString = 'hello world';
testString = 'hello typescript';
const constString = 'Hello';
// constString = 'Hello';
// 元组类型
let tuple = ['Hello', 100];
