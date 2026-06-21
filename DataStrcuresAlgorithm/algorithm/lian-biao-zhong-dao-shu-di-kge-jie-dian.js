/**
 * @description 链表中倒数第k个节点
 * 输入一个链表，输出该链表中倒数第k个节点，为了符合大多数人的习惯，
 * 本题从1开始计数，即链表的尾节点是倒数第1个节点。
 * 例如，一个链表有6个节点，从头节点开始，它们的值依次是1,2,3,4,5,6.这个链表的倒数第3个节点是值为4的节点
 * 示例：
 * 给定i个链表：1->2->3->4->5 和 k =2
 * 返回链表 4->5
*/
/**
 * 顺序处理法
 * 时间复杂度O(n)
 * 空间复杂度O(1)
*/
var getKthFromEnd = function(head, k) {
    let node = head;
    let n = 0;
    //1. 获取列表长度n
    while(node) {
        node = node.next;
        n++;
    }
    //2. 从头节点去遍历返回第 n-k个
    node = head;
    for(let i=0; i< n-k; i++) {
        node = node.next;
    }
    return node;
}

// 快慢指针
// fast 指向链表k+1个节点
// slow 指向链表的第1个节点
// fastIndex(n-1) - slowIndex(k-1) = k
var getKthFromEnd = function(head, k) {
    let fast = head;
    let slow = head;
    // 1.fast 指向链表k+1个节点
    while(fast && k> 0) {
        [fast, k] = [fast.next, k-1]
    }

    // 2.fastIndex(n-1) - slowIndex(k-1) = k
    // 接下来同时移动 fast 和next, 一次往后移动一个位置
    while(fast) {
        [fast, slow] = [fast.next, slow.next]
    }
    return slow;
}