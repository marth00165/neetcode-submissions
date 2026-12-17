class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let scores = []

        let finalScore = 0;

        for (let i = 0; i < operations.length; i++) {
            let operation = operations[i];
            let lastScoreIdx = scores.length - 1;
            let secondLastIdx = lastScoreIdx - 1;

            if (operation === '+'){
                if (secondLastIdx >= 0) {
                scores.push(scores[lastScoreIdx] + scores[secondLastIdx])
                } else {
                    scores.push(scores[lastScoreIdx])
                }
            }

            if (operation === 'D'){
                scores.push((scores[lastScoreIdx] * 2));
            }

            if (operation === 'C'){
                scores.pop();
            }

            const num = parseInt(operation, 10);

            if (!Number.isNaN(num)) {
                scores.push(num);
            }
        }

        for (let x = 0; x < scores.length; x++){
            let score = scores[x]

            finalScore = finalScore + score;
        }

        return finalScore;

    }
}
