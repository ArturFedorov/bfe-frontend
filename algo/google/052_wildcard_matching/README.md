# 052. Wildcard Matching (LeetCode 44)

**Difficulty:** Hard
**Topics:** String, Dynamic Programming, Greedy, Recursion

---

## Description

Given a string `s` and a wildcard pattern `p`, return `true` if the pattern
matches the **entire** string. The pattern supports two special characters:

- `'?'` matches exactly one arbitrary character.
- `'*'` matches any sequence of characters, including the empty sequence.

Every other pattern character matches only itself. (Unlike regex, `'*'` here
stands alone — it does not repeat the previous character.)

## Examples

```ts
isMatch('aa', 'a'); // false  (pattern does not cover the second 'a')
isMatch('aa', '*'); // true
isMatch('cb', '?a'); // false  ('?' matches 'c', but 'a' != 'b')
isMatch('adceb', '*a*b'); // true   ('' + 'a' + 'dce' + 'b')
isMatch('acdcb', 'a*c?b'); // false
```

## Constraints

- `0 <= s.length, p.length <= 2000`
- `s` has only lowercase letters; `p` has lowercase letters, `'?'` and `'*'`.

## Target

O(m · n) time (m = `s.length`, n = `p.length`), O(n) space with a rolling row.

- **State:** `dp[i][j]` = whether the first `i` characters of `s` are matched by
  the first `j` characters of `p`.
- **Transition:** if `p[j - 1] === '*'`: `dp[i][j] = dp[i][j - 1] || dp[i - 1][j]`
  (the star matches nothing, or it absorbs `s[i - 1]` and keeps going);
  if `p[j - 1]` is `'?'` or equals `s[i - 1]`: `dp[i][j] = dp[i - 1][j - 1]`;
  otherwise `false`.
- **Base case:** `dp[0][0] = true`; `dp[0][j] = true` only while `p[0..j)` is
  all stars; `dp[i][0] = false` for `i > 0`.

The adversarial tests (a long run of `a`s against `'*a*a*a…*b'`) make plain
backtracking try exponentially many ways to split the string between the stars.

## Interviewer follow-up

- Bring the space down from O(m · n) to O(n) (one rolling row), then to O(1)
  with the greedy two-pointer "remember the last star" technique — why is it
  correct to backtrack only to the most recent star?
- How would you return the substring each `'*'` matched (reconstruction)?
- Compare with LC 10 (regex): why is `'*'` here easier to handle?
