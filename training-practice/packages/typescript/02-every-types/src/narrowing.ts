function printAll(str: string | string[] | null) {
    if (str && typeof str === 'object') {
        for(const s of str) {
            console.log(s)
        }
    } else if (typeof str === 'string') {
        console.log(str)
    } else {

    }
}
printAll(null);

function multiplyAll(
    values: number[] | undefined,
    factor: number,
) {
    if (!values) {
        return values;
    } else {
        return values.map((x) => x * factor)
    }
}
console.log(multiplyAll([2,3,4,5], 2));
console.log(multiplyAll(undefined, 2));

function example(x: string | number, y: string | boolean) {
    if (x === y) {
        x.toUpperCase();
        y.toLowerCase();
    } else {
        console.log(x);
        console.log(y);
    }
}
example(1, true);

interface Container {
    value: number | null | undefined;
}
function multiplyValue(obj: Container, factor: number) {
    console.log(obj.value);
    if (obj.value != null) {
        obj.value *= factor;
    }
}

multiplyValue({ value: 5}, 6)

// in操作符缩小
type Fish = { swim: () => void };
type Bird = { fly: () => void };
type Human = { swim?: () => void; fly?: () => void };

function move(animal: Fish | Bird) {
    if ('swim' in animal) {
        return animal.swim();
    }
    return animal.fly();
}
function move2(animal: Fish | Bird | Human) {
    if ('swim' in animal) {
        return (animal as Fish).swim();
    }
    return (animal as Bird).fly();
}

// instanceof 缩小
function logValue(x: Date | string) {
    if (x instanceof Date) {
        console.log(x.getMonth());
    } else {
        console.log(x.toUpperCase());
    }
}
logValue(new Date())
logValue('hello')

// 分配缩小
let x4 = Math.random() < 0.5 ? 'hello' : 10;
x4 = 1;
console.log(x4)
x4 = 'goodbye';
console.log(x4)
// x4 = true;

// 控制流分析
function example2() {
    let x: string | number | boolean;
    x = Math.random() < 0.5;
    console.log(x);

    if (Math.random() < 0.5) {
        x = 'hello';
    } else {
        x = 100;
    }
    console.log(x);
    return x;
}
let x5 = example2();
x5 = 'world';
x5 = 10;
// x5 = true;

// 类型谓词

type Fish2 = {
    name: string;
    swim: () => void;
}
type Bird2 = {
    name: string;
    fly: () => void;
}
function isFish(pet: Fish2 | Bird2): pet is Fish2 {
    return (pet as Fish2).swim !== undefined;
}
function getSmallPet(): Fish2 | Bird2 {
    let fish: Fish2 = {
        name: 'goldfish',
        swim() {}
    };
    let bird: Bird2 = {
        name: 'eagle',
        fly() {}
    };
    return Math.random() < 0.5 ? fish : bird;
}
let pet = getSmallPet();
if (isFish(pet)) {
    pet.swim();
} else {
    pet.fly();
}
const zoo: (Fish2 | Bird2)[] = [getSmallPet(), getSmallPet(), getSmallPet()]
const underWater1: Fish2[] = zoo.filter(isFish);
const underWater2: Fish2[] = zoo.filter(isFish) as Fish2[];
const underWater3: Fish2[] = zoo.filter((pet): pet is Fish2 => {
    if (pet.name === 'frog') {
        return false;
    }
    return isFish(pet);
});


// union
// interface Shape {
//     kind: 'circle' | 'square';
//     radius?: number;
//     sideLength?: number;
// }
// function handleShape(shape: Shape) {
//     if (shape.kind === 'rect') {
//     } else {
//     }
// }
// function handleShape(shape: Shape) {
//     return Math.PI * shape.radius ** 2;
//     if (shape.kind === 'circle') {
//     } else {
//     }
// }

interface Circle {
    kind: 'circle';
    radius: number;
}

interface Square {
    kind: 'square';
    sideLength: number;
}

type Shape = Circle | Square;
function handleShape(shape: Shape) {
    if (shape.kind === 'circle') {
        return Math.PI * shape.radius ** 2;
    } else {
        return shape.sideLength ** 2;
    }
}

// never 类型与穷尽性检查

function handleShape2(shape: Shape) {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2;
        case 'square':
            return shape.sideLength ** 2;
        default:
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;

    }
}
// handleShape2({  kind: 'circle2', radius: 10 })