/**
 * 方法一：贪心
思路与算法

此题的关键在于题目的最后一句话：

注意，同一个包裹中的苹果可以分装到不同的箱子中。

由于这个条件的存在，我们只需要考虑苹果的总数，而无需考虑原先的包裹是怎么分装苹果的。

此时显然可以使用贪心策略：由于题目已经保证 ∑ 
i=0
n−1
​
 apple[i]≤∑ 
n=0
m−1
​
 capacity[i]，只需要从大到小依次选择装苹果的箱子，直到所有苹果都被分装完毕。可以证明，如果在某步选择了较小的箱子，总是可以用更大的箱子替换它来得到更优的结果，故该贪心策略成立，此时选择的分装方案就是所用箱子最少的方案。

*/
var minimumBoxes = function (apple, capacity) {
    let sum = apple.reduce((a, b) => a + b, 0);

    capacity.sort((a, b) => b - a);

    let need = 0;
    while (sum > 0) {
        sum -= capacity[need];
        need += 1;
    }

    return need;
};
/**
 * 复杂度分析

时间复杂度：O(n+mlogm)，其中 n 是 apple 的长度，m 是 capacity 的长度，遍历 apple 需要 O(n)，对 capacity 排序需要 O(mlogm)，故总计需要 O(n+mlogm)。

空间复杂度：若排序是就地的为 O(1)，若排序需要额外空间则为 O(m)。

*/