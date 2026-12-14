# 046. Coin Change (LeetCode 322)

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Breadth-First Search

---

## Description

You are given the distinct coin denominations `coins` (an unlimited supply of
each) and a target `amount`. Return the smallest number of coins whose values
add up to exactly `amount`. If no combination of coins reaches `amount`, return
`-1`. Reaching an amount of `0` needs zero coins.

## Examples

```ts
coinChange([1, 2, 5], 11); // 3   (5 + 5 + 1)
coinChange([2], 3); // -1  (odd amount from even coins)
coinChange([1], 0); // 0
coinChange([1, 3, 4], 6); // 2   (3 + 3; greedy 4 + 1 + 1 uses 3)
```

## Constraints

- `1 <= coins.length <= 12`
- `1 <= coins[i] <= 2^31 - 1`
- `0 <= amount <= 10^4`

## Target

O(amount · coins.length) time, O(amount) space.

- **State:** `dp[a]` = fewest coins that sum to exactly `a` (`Infinity` if
  unreachable).
- **Transition:** `dp[a] = min over coins c <= a of dp[a - c] + 1`.
- **Base case:** `dp[0] = 0`.

The large-input tests (amounts near 10^4, including an impossible one) make
un-memoised recursion over "which coin next" blow up exponentially.

## Interviewer follow-up

- Return the actual coins used, not just the count (store the last coin chosen
  for each amount and walk back from `amount`).
- **LC 518 — Coin Change II:** count the number of combinations that make the
  amount. Why does the loop order (coins outer vs amounts outer) now matter?
- Why does a greedy "largest coin first" fail here, and for which coin systems
  is it actually correct?
