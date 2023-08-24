/**
 * abababc的状态机
 * 自动生成状态机
*/


const check = (pattern)=> {
    let state = start;
    for (let c of pattern.slice('')) {
        //console.log(state.name, c);
        state = state(c);
    }
    if (state === success) {
        return true;
    }
    return false;
}

// var afterB2 = genState('c', success, afterB);
// var afterA2 = genState('b', afterB2, afterA);
// var afterB = genState('a', afterA2, start);
// var afterA = genState('b', afterB, start);

// var afterB2 = StateFunc('c', success, afterB);
// var afterA2 = StateFunc('b', afterB2, afterA);
// var afterB = StateFunc('a', afterA2, start);
// var afterA = StateFunc('b', afterB, start);

// function StateFunc(nextChar, nextState, redirectState) {
//     return (char)=>{
//         if(char === nextChar) return nextState;
//         return redirectState(char);
//     }
// }
function start(char) {
    if(char === 'a') return afterA;
    return start;
}
function afterA(char) {
    if(char === 'b') return afterB;
    return start(char);
}
function afterB(char) {
    if(char === 'a') return afterA2;
    return start(char);
}
function afterA2(char) {
    if(char === 'b') return afterB2;
    return afterA(char);
}
function afterB2(char) {
    if(char === 'c') return success;
    return afterB(char);
}
function success() {
    return success;
}
function fail() {
    return fail;
}

console.log(check(''))
