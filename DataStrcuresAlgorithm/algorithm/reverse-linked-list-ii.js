/**
 * @description 反转链表
 * 给你单链表的头指针 head 和两个整数 left 和 right ，
 * 其中 left <= right 。请你反转从位置 left 到位置 right 
 * 的链表节点，返回 反转后的链表 。
 * 输入：head = [1,2,3,4,5], left = 2, right = 4
输出：[1,4,3,2,5]
示例 2：

输入：head = [5], left = 1, right = 1
输出：[5]

*/

// 链表节点定义
function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
}

/**
 * 数组转链表
 * [1,2,3] => 1 -> 2 -> 3
 */
function arrayToList(arr) {
    const dummy = new ListNode(0);
    let cur = dummy;

    for (const val of arr) {
        cur.next = new ListNode(val);
        cur = cur.next;
    }

    return dummy.next;
}
/**
 * 链表转数组
 * 1 -> 2 -> 3 => [1,2,3]
 */
function listToArray(head) {
    const result = [];

    while (head) {
        result.push(head.val);
        head = head.next;
    }

    return result;
}


/**
 * 反转链表指定区间
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function(head, left, right) {
    let pre = dummyNode = { next: head }
    for(let i=0; i<left - 1; i++) {
        pre = pre.next
    }
    let cur = pre.next
    for(let i=0; i<right-left; i++) {
        const next = cur.next;
        cur.next = next.next;
        next.next = pre.next;
        pre.next = next; 
    }
    return dummyNode.next;
};
/**
 * 输入：head = [1,2,3,4,5], left = 2, right = 4
输出：[1,4,3,2,5]

*/
const head = arrayToList([1, 2, 3, 4, 5]);

const result = reverseBetween(head, 2, 4);

console.log(head, listToArray(result));