# 051. Regular Expression Matching (LeetCode 10)

**Difficulty:** Hard
**Topics:** String, Dynamic Programming, Recursion

---

## Description

Implement a tiny regular-expression matcher. Given a string `s` and a pattern
`p`, return `true` if the pattern matches the **entire** string (not just a
substring). The pattern supports two special characters:

- `'.'` matches any single character.
- `'*'` matches zero or more copies of the character (or `'.'`) directly before
  it.

Every other pattern character matches only itself. Each `'*'` is guaranteed to
follow a letter or `'.'`.

## Examples

```ts
isMatch('aa', 'a'); // false  (pattern too short to cover the whole string)
isMatch('aa', 'a*'); // true   ('a' repeated twice)
isMatch('ab', '.*'); // true   (any character, any number of times)
isMatch('aab', 'c*a*b'); // true   (zero c's, two a's, one b)
isMatch('mississippi', 'mis*is*p*.'); // false
```

## Constraints

- `1 <= s.length <= 20`, `1 <= p.length <= 20` (tests also cover an empty `s`
  and one adversarial case with `s.length = 26`, `p.length = 25`)
- `s` has only lowercase letters; `p` has lowercase letters, `'.'` and `'*'`.
- Every `'*'` has a valid preceding character.

## Target

O(m · n) time and space (m = `s.length`, n = `p.length`); O(n) space with a
rolling row.

- **State:** `dp[i][j]` = whether the suffix `s[i..]` is matched by the pattern
  suffix `p[j..]`.
- **Transition:** let `first = i < m && (p[j] === s[i] || p[j] === '.')`.
  If `p[j + 1] === '*'`: `dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j])`
  (use the star zero times, or consume one character and stay on the star).
  Otherwise: `dp[i][j] = first && dp[i + 1][j + 1]`.
- **Base case:** `dp[m][n] = true` (empty matches empty); `dp[i][n] = false`
  for `i < m`.

The adversarial tests (`'aaaa…ab'` against `'a*a*a*…c'`) make plain
backtracking try exponentially many ways to split the `a`s between the stars.

## Interviewer follow-up

- Reduce the table to O(n) space (one or two rolling rows).
- Add `'+'` (one or more) and `'?'` (zero or one) to the pattern language —
  what changes in the transition?
- Top-down memoised recursion vs bottom-up table: which is easier to get right
  in an interview, and what is the recursion depth?
