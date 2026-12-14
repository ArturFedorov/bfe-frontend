# 007. Longest Palindromic Substring (LeetCode 5)

**Difficulty:** Medium
**Topics:** String, Two Pointers, Dynamic Programming

---

## Description

Given a string `s`, return its longest **contiguous** substring that reads the
same forwards and backwards. If several substrings share the maximum length,
returning any one of them is accepted.

## Examples

```ts
longestPalindrome('babad'); // 'bab' (or 'aba')
longestPalindrome('cbbd');  // 'bb'
longestPalindrome('a');     // 'a'
```

## Constraints

- `1 <= s.length <= 1000` (the large test uses ~6000)
- `s` consists of English letters and digits.

## Target

O(n^2) time, O(1) space: expand around each of the `2n - 1` centres (single
characters for odd lengths, gaps for even lengths). The large-input test (~6000
characters, two long runs of `a` split by a short core) fails the O(n^3)
"check every substring" approach, including the longest-first variant.

## Interviewer follow-up

- Handle both odd and even lengths without duplicating code.
- Manacher's algorithm: O(n) time.
- Count all palindromic substrings (LC 647), or find the longest palindromic **subsequence** (LC 516).
