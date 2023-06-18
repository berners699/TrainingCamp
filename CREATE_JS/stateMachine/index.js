/***
 * 状态机
 * 利用状态机思路，不用正则处理浮点数
 * 解释：每个状态都是一个机器，每个state都是一个状态机包含输入、输出、转移关系
 * 有限状态机，状态机是有限的。
 * 分为
 * mealy 状态机，以下就是。return 的东西和输入相关。常见用函数的形式来表达。
 *  平常用的最多。
 * moore 状态机，可以在if里面做一下其他处理，return 的只有一个。
 *  比mealy型状态机简单。
 *  我们使用类似于链表的结构来表达。
 * 
 * 无限状态机太复杂。处理字符串又是状态机的典型场景。状态机是一个非常重要的编程思想。
 * 它可以用在各种地方，比如网络请求、网络连接等。状态机的时间复杂度要比正则的时间复杂度底。
 * 状态机时间复杂度为O(n). 正则由于有回溯算法，复杂度可以达到O(n2)
 *
 */
const str = "0.123456789";
const EOF = Symbol("EOF");
console.log("result", check(str));
function check(str) {
  let state = start;
  for (let c of str.split("").concat(EOF)) {
    console.log(state.name, c);
    state = state(c);
  }
  if (state === success) {
    return true;
  }
  return false;
}

// 只处理一个字符[-.a]
function start(char) {
  if (char === "-") { 
    return afterMinus;
  } else if (char === "0") {
    return afterZero;
  } else if (
    "0".charCodeAt(0) < char.charCodeAt(0) &&
    char.charCodeAt(0) <= "9".charCodeAt(0)
  ) {
    return afterNumber;
  } else if (char === ".") {
    return afterDot;
  } else {
    return fail;
  }
}
// 前面是负号，后面可以有数字、点[0-9.]
function afterMinus(char) {
  if (char === EOF) {
    return fail;
  } else if (char === "0") {
    return afterZero;
  } else if (
    "0".charCodeAt(0) < char.charCodeAt(0) &&
    char.charCodeAt(0) <= "9".charCodeAt(0)
  ) {
    return afterNumber;
  } else if (char === ".") {
    return afterDot;
  } else {
    return fail;
  }
}
// 前面是数字，后面可以有数字、点
function afterNumber(char) {
  if (char === EOF) {
    return success;
  } else if (
    "0".charCodeAt(0) <= char.charCodeAt(0) &&
    char.charCodeAt(0) <= "9".charCodeAt(0)
  ) {
    return afterNumber;
  } else if (char === ".") {
    return afterDot;
  } else {
    return fail;
  }
}
// 前面是. ，后面可以有数字
function afterDot(char) {
  if (char === EOF) {
    return success;
  } else if (
    "0".charCodeAt(0) <= char.charCodeAt(0) &&
    char.charCodeAt(0) <= "9".charCodeAt(0)
  ) {
    return afterDot;
  } else {
    return fail;
  }
}
// 
function afterZero(char) {
  if (char === EOF) {
    return success;
  } else if (char === ".") {
    return afterDot;
  } else {
    return fail;
  }
}
function success(char) {
  throw new Error("invoke error");
}
function fail(char) {
  return fail;
}


