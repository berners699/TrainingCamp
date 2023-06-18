/**
 * abcde的状态机
*/
/**
let state = start;
let pattern = 'abcbcde';
const check = (pattern) => {
    for(let char of pattern) {
        state = state(char);
    }
    if(state === charE) {
        return true;
    }
    return false;
}
console.log(check(pattern))

function start(char) {
    if (char === 'a') return charA;
    return start;
}
function charA(char) {
    if (char === 'b') return charB;
    return start(char);
}
function charB(char) {
    if (char === 'c') return charC;
    return start(char);
}
function charC(char) {
    if (char === 'd') return charD;
    return start(char);
}
function charD(char) {
    if (char === 'e') return charE;
    return start(char);
}
function charE(char) {
    return charE;
}
 */

/**
 * ababc 的状态机
 */

// const check = (pattern)=>{
//     let state = start;
//     for(const char of pattern) {
//         state = state(char)
//     }
//     if(state === afterC) {
//         return true;
//     }
//     return false;
// }
// console.log(check(pattern))
// function start(char) {
//     if (char === 'a') return afterA;
//     return start;
// }
// function afterA(char) {
//     if (char === 'b') return afterB;
//     return start(char);
// }
// function afterB(char) {
//     if (char === 'a') return afterA2;
//     return start(char);
// }
// function afterA2(char) {
//     if (char === 'b') return afterB2;
//     return start(char);
// }
// function afterB2(char) {
//     if (char === 'c') return afterC;
//     return afterB(char);
// }
// function afterC() {
//     return afterC;
// }
// var charA = StateFunc('b', charB, start)('a');
// var charB = StateFunc('a', charA2, start)('b');
// var charA2 = StateFunc('b', charB2, start)('a');
// var charB2 = StateFunc('c', charC, charB)('b');

var pattern = 'ababababc';
var states = [start]
for(let i=0; i<pattern.length; i++) {
    states.push( StateFunc(pattern[i], i+1, 0) )
}
function start(char) {
    if (char === pattern[0]) return states[1];
    return start;
}
function getNext(pattern) {
    let j = 0;
    let next = [];
    next[0] = 0;
    for (let i = 1; i < pattern.length; i++) {
        while (j > 0 && pattern[i] != pattern[j]) { // j要保证大于0，因为下面有取j-1作为数组下标的操作
            j = next[j - 1]; // 注意这里，是要找前一位的对应的回退位置了
        }
        if (pattern[i] == pattern[j]) {
            j++;
        }
        next[i] = j;
    }
    return next;
}
function charC() {
    return charC;
}
var charB2 = StateFunc('c', charC, charB);
var charA2 = StateFunc('b', charB2, start);
var charB = StateFunc('a', charA2, start);
var charA = StateFunc('b', charB, start);

function StateFunc(nextChar, nextStateIndex, redirectStateIndex) {
    return (char)=> {
        if (char === nextChar) return states[nextStateIndex];
        return states[redirectStateIndex](char);
    }
}