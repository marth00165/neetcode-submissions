class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} threshold
     * @return {number}
     */
    numOfSubarrays(arr, k, threshold) {
        const targetSum = threshold * k;

        let windowSum = 0;
        let count = 0;

        for (let right =0; right < arr.length; right ++) {
            windowSum += arr[right];

            if (right >= k - 1) {
                if (windowSum >= targetSum) {
                    count ++;
                }

                windowSum -= arr[right - k + 1];
            }
        }

        return count
    }
}
