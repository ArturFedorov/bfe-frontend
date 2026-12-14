/** Returns the maximum coins obtainable by bursting all balloons in nums. */
export function maxCoins(nums: number[]): number {
  const vals = [1, ...nums, 1];
  const size = vals.length;
  // dp[l][r]: best coins for bursting everything strictly between l and r;
  // k is the balloon burst last in (l, r), so its neighbours are vals[l] and vals[r].
  const dp: number[][] = Array.from({ length: size }, () =>
    new Array<number>(size).fill(0),
  );
  for (let len = 2; len < size; len++) {
    for (let l = 0; l + len < size; l++) {
      const r = l + len;
      let best = 0;
      for (let k = l + 1; k < r; k++) {
        const coins = dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r];
        if (coins > best) {
          best = coins;
        }
      }
      dp[l][r] = best;
    }
  }
  return dp[0][size - 1];
}
