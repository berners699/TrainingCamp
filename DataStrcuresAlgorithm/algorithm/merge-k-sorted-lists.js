/**
 * @description 合并 K 个升序链表
 * 给你一个链表数组，每个链表都已经按升序排列。

请你将所有链表合并到一个升序链表中，返回合并后的链表。

 

示例 1：

输入：lists = [[1,4,5],[1,3,4],[2,6]]
输出：[1,1,2,3,4,4,5,6]
解释：链表数组如下：
[
  1->4->5,
  1->3->4,
  2->6
]
将它们合并到一个有序链表中得到。
1->1->2->3->4->4->5->6
示例 2：

输入：lists = []
输出：[]
示例 3：

输入：lists = [[]]
输出：[]
*/
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function(lists) {
    const k = lists.length;
    if (k ==0) {
        return null;
    }
    if (k ===1) {
        return lists[0]
    }
    let dummyNode = current = {next: null}
    let a = new Array(k).fill(0)
    let min // 记录最小值
    let minI //最小值的下标
    while(1) {
        if(a.reduce((x,y)=> x+y) === k) {
            break;
        }
        min = Math.pow(-10, 4) - 1;
        for(let i=0; i<k; i++) {
            if (a[i] === 1) {
                continue;
            }
            let cur = lists[i]
            if (cur == null) {
                a[i] = 1;
                continue;
            }
            if (min > cur.val) {
                min = cur.val;
                minI = i
            }
        }
        if (min !== Math.pow(-10, 4) - 1) {
            // 找到了有效的最小值
            current.next = lists[minI];
            current = current.next;
            lists[minI] = lists[minI].next;
            if (lists[minI] === null) {

            }
        }
    }

    return dummyNode.next
};