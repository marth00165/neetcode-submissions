class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubarraySumCircular(nums) {
        let maxSum = nums[0];
        let currMax = 0;
        let currMin = 0;
        let minSum = nums[0];
        let total = 0;

        for (let i = 0; i < nums.length; i++){
            let num = nums[i];
            total += num;
            currMax = Math.max(currMax, 0);
            currMin = Math.min(currMin, 0);
            currMax += num;
            currMin += num;
            maxSum = Math.max(currMax, maxSum);
            minSum = Math.min(currMin, minSum);
        }

        let actualMax = maxSum > 0 ? Math.max(maxSum, (total - minSum)) : maxSum;



        return actualMax
    }
}
