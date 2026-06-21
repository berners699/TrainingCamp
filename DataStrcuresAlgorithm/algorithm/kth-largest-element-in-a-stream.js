/**
 * @description 数据流中的第 K 大元素
 * 设计一个找到数据流中第 k 大元素的类（class）。注意是排序后的第 k 大元素，不是第 k 个不同的元素。

请实现 KthLargest 类：

KthLargest(int k, int[] nums) 使用整数 k 和整数流 nums 初始化对象。
int add(int val) 将 val 插入数据流 nums 后，返回当前数据流中第 k 大的元素。
*/
/**
 * @param {number} k
 * @param {number[]} nums
 */
// 把前 k 大元素找出来 ，并且把这k个元素里面的最小值找出来
var KthLargest = function(k, nums) {
    this.k = k;
    // 这个最小堆只有k个元素
    this.heap = new MinHeap()
    for(const node of nums) {
        this.add(node)
    }
};

/** 
 * @param {number} val
 * @return {number}
 */
KthLargest.prototype.add = function(val) {
    this.heap.push(node);
    if (this.heap.size() > this.k) {
        this.heap.pop()
    }
    // k个元素
    return this.heap.peek()
};
class MinHeap {
    constructor() {
        this.data = []
    }
    size() {
        return this.data[0].length
    }
    peek() {
        // 获取最小堆的最小值
        return this.size() === 0 ? null : this.data[0]
    }
    push(node) {

    }
}

/** 
 * Your KthLargest object will be instantiated and called as such:
 * var obj = new KthLargest(k, nums)
 * var param_1 = obj.add(val)
 */
