# 042. Generate Parentheses (LeetCode 22)

**Difficulty:** Medium
**Topics:** String, Backtracking, Dynamic Programming

---

## Description

Given `n`, return every string made of exactly `n` opening and `n` closing round brackets
that is **well-formed**: reading left to right, the number of `)` never exceeds the number
of `(` seen so far, and both counts are equal at the end. The strings may be returned in
any order.

## Examples

```ts
generateParenthesis(3); // ['((()))', '(()())', '(())()', '()(())', '()()()']
generateParenthesis(1); // ['()']
```

## Constraints

- `1 <= n <= 8` (tests go up to `n = 13`, 742,900 strings)

## Target

Backtracking that only appends `(` while fewer than `n` are open and only appends `)`
while it would not exceed the open count, so every leaf is a valid string. Time
O(4^n / sqrt(n)) — proportional to the output size (the n-th Catalan number) times `2n`.
The `n = 13` test (2^26 candidates) fails the approach that generates all `2^(2n)` bracket strings and
filters the valid ones.

## Interviewer follow-up

- Return only the count (Catalan number via DP or the closed formula).
- Generate the k-th valid string in lexicographic order without generating the others.
- Support several bracket types (`()`, `[]`, `{}`) — what changes in the pruning?
