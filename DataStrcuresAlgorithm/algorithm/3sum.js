/**
 * @depscrition 三数之和
 *给你一个整数数组 nums ，判断是否存在三元组 [nums[i], nums[j], nums[k]] 满足 i != j、i != k 且 j != k ，同时还满足 nums[i] + nums[j] + nums[k] == 0 。请你返回所有和为 0 且不重复的三元组。

注意：答案中不可以包含重复的三元组。
*/
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    const res = [];
    const len = nums.length;
    if (len < 3) {
        return res;
    }
    // a+b+c=0
    // a<=0 
    nums.sort((a,b) => a-b)
    for(let first=0; first<len-2; first++) {
        if(nums[first] > 0) {
            break;
        }
        if(first > 0 && nums[first] === nums[first-1]) {
            continue;
        }
        let third = len - 1;
        for(let second=first+1; second<len-1; second++) {
            if(second > first+1 && nums[second] === nums[second-1]) {
                continue;
            }
            while((second < third) && 
            (nums[first] + nums[second] + nums[third]>0)) {
                third--
            }
            if (second===third) {
                break;
            }
            if(nums[first] + nums[second] + nums[third] === 0) {
                res.push([nums[first], nums[second], nums[third]])
            }
        }
    }

    return res
};
