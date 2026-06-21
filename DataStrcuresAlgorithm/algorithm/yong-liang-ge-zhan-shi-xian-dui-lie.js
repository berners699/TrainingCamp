/**
 * 用两个栈实现一个队列，队列的声明如下，请实现它的
 * 两个函数 appendTail 和 deleteHead ，分别完成在
 * 队列尾部插入整数和队列头部删除整数的功能（若队列中没有
 * 元素，deleteHead 操作返回 -1）
 * 示例1：
 * 输入：["CQueue", "appendTail", "deleteHead", "deleteHead", "deleteHead"]
 * [[], [3], [], []]
 * 输出：[null, null, 3, -1, -1]
 * 
 * 示例2：
 * 输入：["CQueue", "deleteHead", "appendTail","appendTail", "deleteHead", "deleteHead"]
 * [[], [], [5], [2], [], []]
 * 输出：[null, -1, null, null, 5, 2]
*/


var CQueue = function() {
    this.inStack = [];
    this.outStack = [];

};

/** 
 * @param {number} value
 * @return {void}
 */
CQueue.prototype.appendTail = function(value) {
    this.inStack.push(value)
};

/**
 * @return {number}
 */
CQueue.prototype.deleteHead = function() {
    if (this.outStack.length === 0) {
        if (this.inStack.length == 0) {
            return -1
        } else {
            this.in2out()
        }
    }
    return this.outStack.pop()
};
CQueue.prototype.in2out = function() {
    while(this.inStack.length) {
        this.outStack.push(
            this.inStack.pop()
        )
    }
};
/** 
 * Your CQueue object will be instantiated and called as such:
 * var obj = new CQueue()
 * obj.appendTail(value)
 * var param_2 = obj.deleteHead()
 */