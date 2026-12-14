/** Returns the maximum total profit of a set of non-overlapping jobs. */
export function jobScheduling(
  startTime: number[],
  endTime: number[],
  profit: number[],
): number {
  const n = startTime.length;
  const order = Array.from({ length: n }, (_, i) => i).sort(
    (a, b) => endTime[a] - endTime[b],
  );
  const ends = order.map((i) => endTime[i]);
  // dp[i] = best profit from the first i jobs (by end time).
  const dp = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const job = order[i - 1];
    // k = count of jobs ending at or before this job's start (upper bound).
    let lo = 0;
    let hi = i - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (ends[mid] <= startTime[job]) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    dp[i] = Math.max(dp[i - 1], profit[job] + dp[lo]);
  }
  return dp[n];
}
