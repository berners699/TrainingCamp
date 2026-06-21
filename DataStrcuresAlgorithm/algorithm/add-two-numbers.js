/**
 * 链表 
 * 给你两个 非空 的链表，表示两个非负的整数。它们每位数字都是按照 逆序 的方式存储的，并且每个节点只能存储 一位 数字。

请你将两个数相加，并以相同形式返回一个表示和的链表。

你可以假设除了数字 0 之外，这两个数都不会以 0 开头。


示例 1：

    2 -> 4 ->3
    5 -> 6 ->4
    7 -> 0 ->8
输入：l1 = [2,4,3], l2 = [5,6,4]
输出：[7,0,8]
解释：342 + 465 = 807.
示例 2：

输入：l1 = [0], l2 = [0]
输出：[0]
示例 3：

输入：l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
输出：[8,9,9,9,0,0,0,1]
 

提示：

每个链表中的节点数在范围 [1, 100] 内
0 <= Node.val <= 9
题目数据保证列表表示的数字不含前导零
*/
function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
}

function arrayToList(arr) {
    let dummy = new ListNode(0);
    let cur = dummy;

    for (const n of arr) {
        cur.next = new ListNode(n);
        cur = cur.next;
    }

    return dummy.next;
}

/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    let current1 = l1, current2 = l2;
    let tem = 0;
    let res = cur = { next: null }

    while(current1 != null || current2 != null) {
        let sum = 0;
        if (current1) {
            sum += current1.val
        }
        if (current2) {
            sum += current2.val
        }
        sum += tem;
        tem = Math.floor(sum / 10);
        cur.next = {
            val: sum % 10,
            next: null
        }
        cur = cur.next

        if (current1) {
            current1 = current1.next
        }
        if (current2) {
            current2 = current2.next
        }
    }
    if (tem !== 0) {
        cur.next = {
            val: tem,
            next: null
        }
    }
    return res.next
};

let l1 = arrayToList([9,9,9,9,9,9,9]);
let l2 = arrayToList([9,9,9,9]);
let result = addTwoNumbers(l1, l2);
function listToArray(head) {
    const result = [];

    while (head) {
        result.push(head.val);
        head = head.next;
    }

    return result;
}
console.log(listToArray(result))