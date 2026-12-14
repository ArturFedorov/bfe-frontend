# 053. Burst Balloons (LeetCode 312)

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming (Interval DP)

---

## Description

A row of `n` balloons has numbers painted on them, given as `nums`. Bursting
balloon `i` earns `left * nums[i] * right` coins, where `left` and `right` are
the numbers on the balloons **currently** adjacent to it (balloons already burst
are gone, so neighbours change over time). If a side has no balloon left, treat
it as a balloon painted `1`. Burst every balloon in whatever order you like and
return the maximum total number of coins.

## Examples

```ts
maxCoins([3, 1, 5, 8]); // 167
// burst 1: 3*1*5 = 15  -> [3,5,8]
// burst 5: 3*5*8 = 120 -> [3,8]
// burst 3: 1*3*8 = 24  -> [8]
// burst 8: 1*8*1 = 8   -> 15 + 120 + 24 + 8 = 167

maxCoins([1, 5]); // 10  (1*1*5 = 5, then 1*5*1 = 5)
```

## Constraints

- `1 <= nums.length <= 300`
- `0 <= nums[i] <= 100`

## Target

O(n³) time, O(n²) space — interval DP over the array padded with a `1` at each
end (`vals = [1, ...nums, 1]`).

- **State:** `dp[l][r]` = the most coins obtainable by bursting every balloon
  strictly between positions `l` and `r` of `vals`, while `l` and `r`
  themselves are still standing.
- **Transition:** pick the balloon `k` (`l < k < r`) that is burst **last** in
  that open interval; its neighbours at that moment are exactly `vals[l]` and
  `vals[r]`, so
  `dp[l][r] = max over k of dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r]`.
  Fill by increasing interval length.
- **Base case:** `dp[l][l + 1] = 0` (no balloons between adjacent positions).
  The answer is `dp[0][n + 1]`.

The large-input tests (n = 300) must finish in well under a second; trying
burst orders (n!) or memoising on the set of remaining balloons (2^n) is
hopeless.

## Interviewer follow-up

- Return an optimal burst order, not just the total (store the best `k` per
  interval and expand it recursively: inner intervals first, `k` last).
- Why does thinking about the **last** balloon burst make the subproblems
  independent, while thinking about the first one does not?
- **LC 1039 — Minimum Score Triangulation of Polygon** / **LC 1000 — Minimum
  Cost to Merge Stones:** same interval-DP shape.
