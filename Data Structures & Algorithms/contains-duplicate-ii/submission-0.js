class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        let dupliSet = new Set();

        let left = 0;
        

        for (let right = 0; right < nums.length; right ++) {
            let num = nums[right];

            if (right - left > k) {
                dupliSet.delete(nums[left]);
                left++;
            }

            if (dupliSet.has(num)) {
                return true
            }

            dupliSet.add(num);
        }

        return false
    }
}
