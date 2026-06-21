/**
 * 给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串 s ，判断字符串是否有效。

有效字符串需满足：

左括号必须用相同类型的右括号闭合。
左括号必须以正确的顺序闭合。
每个右括号都有一个对应的相同类型的左括号。
 

示例 1：

输入：s = "()"

输出：true

示例 2：

输入：s = "()[]{}"

输出：true

示例 3：

输入：s = "(]"

输出：false

示例 4：

输入：s = "([])"

输出：true

示例 5：

输入：s = "([)]"

输出：false

 

提示：

1 <= s.length <= 104
s 仅由括号 '()[]{}' 组成
*/
/**
 * @param {string} s
 * @return {boolean}
 */
var isLeft = function(char) {
    return ['[','{','('].includes(char); 
}
var isValid = function(s) {
    if(s.length % 2 ===1) return false;
    const len = s.length;
    let stack = [s[0]]
    for(let i=1; i<len; i++){
        let n = s[i];
        if(isLeft(n)) {
            stack.push(n);
            continue;
        };
        let prev = stack.pop();
        if (prev ==='[' && n ===']' ||
        prev ==='(' && n===')'||
        prev ==='{' && n==='}') {
            continue
        }
        return false
    }
    return stack.length === 0
};