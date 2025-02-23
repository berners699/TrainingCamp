"use strict";
function printAll(str) {
    if (str && typeof str === 'object') {
        for (const s of str) {
            console.log(s);
        }
    }
    else if (typeof str === 'string') {
        console.log(str);
    }
    else {
    }
}
printAll(null);
function multiplyAll(values, factor) {
    if (!values) {
        return values;
    }
    else {
        return values.map((x) => x * factor);
    }
}
console.log(multiplyAll([2, 3, 4, 5], 2));
console.log(multiplyAll(undefined, 2));
function example(x, y) {
    if (x === y) {
        x.toUpperCase();
        y.toLowerCase();
    }
    else {
        console.log(x);
        console.log(y);
    }
}
example(1, true);
function multiplyValue(obj, factor) {
    console.log(obj.value);
    if (obj.value != null) {
        obj.value *= factor;
    }
}
multiplyValue({ value: 5 }, 6);
function move(animal) {
    if ('swim' in animal) {
        return animal.swim();
    }
    return animal.fly();
}
function move2(animal) {
    if ('swim' in animal) {
        return animal.swim();
    }
    return animal.fly();
}
// instanceof 缩小
function logValue(x) {
    if (x instanceof Date) {
        console.log(x.getMonth());
    }
    else {
        console.log(x.toUpperCase());
    }
}
logValue(new Date());
logValue('hello');
// 分配缩小
let x4 = Math.random() < 0.5 ? 'hello' : 10;
x4 = 1;
console.log(x4);
x4 = 'goodbye';
console.log(x4);
// x4 = true;
// 控制流分析
function example2() {
    let x;
    x = Math.random() < 0.5;
    console.log(x);
    if (Math.random() < 0.5) {
        x = 'hello';
    }
    else {
        x = 100;
    }
    console.log(x);
    return x;
}
let x5 = example2();
x5 = 'world';
x5 = 10;
function isFish(pet) {
    return pet.swim !== undefined;
}
function getSmallPet() {
    let fish = {
        name: 'goldfish',
        swim() { }
    };
    let bird = {
        name: 'eagle',
        fly() { }
    };
    return Math.random() < 0.5 ? fish : bird;
}
let pet = getSmallPet();
if (isFish(pet)) {
    pet.swim();
}
else {
    pet.fly();
}
const zoo = [getSmallPet(), getSmallPet(), getSmallPet()];
const underWater1 = zoo.filter(isFish);
const underWater2 = zoo.filter(isFish);
const underWater3 = zoo.filter((pet) => {
    if (pet.name === 'frog') {
        return false;
    }
    return isFish(pet);
});
function handleShape(shape) {
    if (shape.kind === 'circle') {
        return Math.PI * shape.radius ** 2;
    }
    else {
        return shape.sideLength ** 2;
    }
}
// never 类型与穷尽性检查
function handleShape2(shape) {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2;
        case 'square':
            return shape.sideLength ** 2;
        default:
            const _exhaustiveCheck = shape;
            return _exhaustiveCheck;
    }
}
// handleShape2({  kind: 'circle2', radius: 10 })
