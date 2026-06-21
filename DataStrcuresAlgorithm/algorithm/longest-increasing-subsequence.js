/**
 * @description 最长递增子序列
 * 给你一个整数数组 nums ，找到其中最长严格递增子序列的长度。

子序列 是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，[3,6,2,7] 是数组 [0,3,1,6,2,2,7] 的子序列。

 
示例 1：

输入：nums = [10,9,2,5,3,7,101,18]
输出：4
解释：最长递增子序列是 [2,3,7,101]，因此长度为 4 。
示例 2：

输入：nums = [0,1,0,3,2,3]
输出：4
示例 3：

输入：nums = [7,7,7,7,7,7,7]
输出：1
 

提示：

1 <= nums.length <= 2500
-104 <= nums[i] <= 104
*/
/**
 * @param {number[]} nums
 * @return {number}
 */
/**
 * 动态规划解法：
 * dp[i]记录 nums的下标0-i最长严格递增子序列长度，
 * 且nums[i]在子序列内
*/
var lengthOfLIS = function(nums) {
    const n = nums.length;
    if (n <= 1) {
        return n;
    }
    const dp = new Array(n).fill(1);
    let max = 1;
    for(let i=1; i<n; i++) {
        for(let j = i -1; j >=0; j--) {
            if (nums[i] > nums[j]) {
                // 严格递增，获取d[i] 的最大值
                dp[i] = Math.max(dp[i], dp[j] + 1)
            }
        }
        max = Math.max(dp[i], max)
    }
    return max;
};

// 优化
/**
 * 如果我们要得到最长递增子序列，那么我们需要让序列递增的尽可能慢，
 * 也就是每次在递增子序列最后加上的那个数要尽可能小
 * 动态规划 + 二分查找
 * 1. 用dp[i] 记录长度为 i的最长递增子序列尾部元素的最小值，dp一定是严格递增的。
 * 2. dp[1] 初始值为 num[0] 
 * 3. 如果 dp 中元素都比 num[i] 小，将它插到最后。否则，二分查找 dp,
 * 用 nums[i] 覆盖比它大的元素中最小的那个。
*/
var lengthOfLISOptimization = function(nums) {
    const n = nums.length;
    if (n <= 1) {
        return n;
    }
    const dp = [null, nums[0]];
    let max = 1;
    for(let i=1; i<n; i++) {
        if (dp[max] < nums[i]) {
            dp[++max] = nums[i];
            continue;
        }
        // 二分查找dp
        let pos = 0;
        let left = 1, right = max, mid;
        while(left <= right) {
            mid = (left + right) >> 1;
            if (nums[i] > dp[mid]) {
                // 元素在左边
                left = mid + 1;
                pos = mid;
            } else {
                right = mid - 1;
            }
        }
        dp[pos + 1] = nums[i]
    }
    
    return max;
};
