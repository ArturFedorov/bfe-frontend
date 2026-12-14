/** Returns the fewest coins summing to amount, or -1 if it cannot be made. */
export function coinChange(coins: number[], amount: number): number {
  // dp[a] = fewest coins summing to a; unbounded knapsack over amounts.
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
