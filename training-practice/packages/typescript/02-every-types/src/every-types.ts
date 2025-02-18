// 基元类型
let str: string = 'Hello, world!'
let num: number = 100;
let bool: boolean = true;

// 数组类型
let arr: number[] = [1, 2, 3];
// arr = ['a']
let arr2: Array<number> = [1, 2, 3];
arr2 = []

// any类型
let obj: any = 'Hello';
obj = 100;
obj = {};
// obj.foo(); // js会报错，但是ts不会
// obj = null;
// obj = undefined;
// obj = () => {};
// obj = [];

// 函数
function greet(name: string) {
    console.log('hello, '+ name.toUpperCase()+ '!!')
}
greet('xioaming')

function getFav() {
    return 23;
}
getFav()

const names = ['a', 'b', 'c'];
// ts 类型推断
names.forEach(name => {
    // 上下文推断出name的类型为string类型，所以可以调用string的方法
    name.toLocaleLowerCase();
    // name();
    console.log(name);
})

// 对象类型
function printCoord(pt: { x: number; y: number }) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
// printCoord({ x: 3, y: '11' });
printCoord({ x: 3, y: 10 });

function printName(obj: { name: string, last?: string }) {
    console.log(obj.name);
    // console.log(obj.last.toLocaleLowerCase())
    // if (obj.last) {
    //     console.log(obj.last.toLocaleLowerCase())
    // }
    obj.last?.toString();
}
printName({ name: 'xioaming' });
printName({ name: 'xioaming', last: '123' });
// printName({ name: 'xioaming', last: 123 });
// printName({ name: 'xioaming', type: 'student' });

function printId(id: number | string) {
    console.log(`Your ID is ${id}`);
    // console.log(id.toUpperCase())
    if (typeof id === 'string') {
        console.log(id.toUpperCase())
    } else if (typeof id === 'number') {
        console.log(id)
    }
}
printId(100);
printId('123');
// printId({ id: 100 });

function welcomePeople(x: string[] | string) {
    // console.log('helo, ' + x.join(', '));
    if (Array.isArray(x)) {
        console.log('helo, ' + x.join(', '));
    } else {
        console.log(`Hello, ${x}`);
    }
}
welcomePeople(['xioaming', 'xiaohong']);
welcomePeople('xioaming');
// welcomePeople(100);

function getFristThree(x: number[] | string) {
    return arr.slice(0, 3);
}
// getFristThree(['a', 'b', 'c'])
getFristThree('abcdefg')
getFristThree([1, 2, 3]);

// 类型别名
type Point = { x: number; y: number };
function printCoord2(pt: Point) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
printCoord2({ x: 3, y: 10 });
type ID = number | string;
function printId2(id: ID) {
    console.log(`Your ID is ${id}`);
}
printId2(100);
printId2('123');
// printId2({ id: 100 });
type UserIput = string;
function sanitizedInput(str: string): UserIput {
    return str.toUpperCase();
}
interface Point2 {
    x: number;
    y: number;
}
function printCoord3(pt: Point2) {
    console.log(`The coordinate's x value is ${pt.x} and y value is ${pt.y}`);
}
printCoord3({ x: 3, y: 10 });
// 扩展接口
interface Animal {
    name: string;
}
interface Dog extends Animal {
    breed: string;
}
// const dog: Dog = { name: 'dog' };
const dog: Dog = { name: 'dog', breed: 'dog' };
// type 扩展
type Animal2 = {
    name: string;
}
type Dog2 = Animal2 & { breed: string; };
const dog2: Dog2 = { name: 'dog', breed: 'dog' };
// 向现有的类型添加字段
interface Animal3 {
    name: string;
}
interface Animal3 {
    title: string;
}
// const aaa: Animal3 = { name: 'dog' };
const aaa: Animal3 = { name: 'dog', title: 'dog' };
// 类型创建冲突
// type Animal4 = {
//     name: string;
// }
// type Animal4 = { title: string; };

// 类型断言
const myCanvas = document.getElementById('main_canvas') as HTMLCanvasElement;
console.log(myCanvas)
const myCanvas2 = <HTMLCanvasElement>document.getElementById('main_canvas');
// const x = 'hello' as number;
const x = ('hello' as unknown) as number;

// 文字类型
let testString = 'hello world';
testString = 'hello typescript';

const constString = 'Hello';
// constString = 'Hello';


// 元组类型
let tuple: [string, number] = ['Hello', 100];

