/**
 * abababc的状态机
 * 自动生成状态机
*/
function genState(nextChar, nextStateIndex, redirectStateIndex) {
    return (char)=>{
        if(char === nextChar) return states[nextStateIndex];
        return states[redirectStateIndex](char);
    }
}

function getNext(pattern) {
    const next = new Array(pattern.length).fill(0)
    let j = 0;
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
let states = [];
export function check(source, pattern) {
    function start(char) {
        if(char === pattern[0]) return states[1];
        return start;
    }
    states = [start]
    let next = getNext(pattern);
    for(let i=0; i<pattern.length; i++) {
        const fn = genState(pattern[i], i+1, next[i]);
        states.push( fn );
    }
    states.push(success);
    let state = states[0];
    for(let i=0; i<source.length; i++) {
        state = state(source[i]);
        if(state === success) {
            return i - pattern.length + 1;
        }
    }
    return -1;

}

function success() {
    return success;
}

// function genNext(pattern) {
//     const n = pattern.length;
//     const next = new Array(n).fill(0);
//     let i=1; j =0;
//     while(i < n) {
//         if(pattern[i] === pattern[j]) {
//             j++;
//             i++;
//             next[i] = j;
//         } else if(j === 0){
//             i++;
//             next[i] = j;
//         }else {
//             j = next[j];
//         }
//     }
// }

