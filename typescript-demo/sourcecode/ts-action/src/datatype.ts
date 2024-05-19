// 原始类型
let bool: boolean = true
let num: number = 123
let str: string = 'abc'
// str = 123， ts是强类型语言，数据类型不可以改变

// 数组类型
// 两种方式：类型名称加[]; Array关键字加 < 类型名称 >
// 这里的 Array 是 ts 为我们预定义了一个泛型接口
let arr1: number[] = [1,2,3]
let arr2: Array<number> = [1,2,3]
// 定义不同的数据类型，用到联合类型，
let arr3: Array<number | string> = [1,2,3,'4'] //表示数据类型可以是number和string类型

//元组,是一种特殊的数组，他限定了数组元素的类型和个数
let tuple: [number, string] = [0, '1'] //类型和个数都一一匹配
// 元组的越界问题
tuple.push(2)
console.log(tuple)

//函数
let add = (x: number, y: number) => x + y
//函数类型
let compute: (x:number, y:number) => number
compute = (a, b) => a + b

//对象
let obj: {x: number, y: number} = {x:1, y:2}
obj.x = 3

//symbol
let s1: symbol = Symbol()
let s2 = Symbol()
console.log(s1 === s2)

// undefined ,null
let un: undefined = undefined
let nu: null = null
num = undefined
num = null