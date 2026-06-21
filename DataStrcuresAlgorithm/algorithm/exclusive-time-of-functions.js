/**
 * @depscript 函数的独占时间
 * @param {number} n
 * @param {string[]} logs
 * @return {number[]}
 */
var exclusiveTime = function(n, logs) {
    const len = logs.length;
    const res = new Array(n).fill(0);
    const stack = [];
    let s = logs[0].split(":");
    let prev = s[0];
    let i = 1;
    stack[0] = s[0]

    while(i < len) {
        s = logs[i].split(':');
        if (s[1] === 'start') {
            res[stack[stack.length - 1]] += s[2] - prev;

            stack.push(s[0])
            prev = s[2]
        } else {
            const tem = stack.pop()
            res[tem] += s[2] - prev + 1;
            prev = s[2] - 0 + 1;
        }
        i++;
    }
    return res
};