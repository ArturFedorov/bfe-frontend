# 008. Find All Anagrams in a String (LeetCode 438)

**Difficulty:** Medium
**Topics:** String, Sliding Window, Hash Table

---

## Description

Given strings `s` and `p`, return every start index `i` such that the substring
of `s` starting at `i` with length `p.length` is an anagram of `p` (same letters
with the same multiplicities, in any order). Return the indices in increasing
order. If `p` is longer than `s`, the answer is empty.

## Examples

```ts
findAnagrams('cbaebabacd', 'abc'); // [0, 6]
findAnagrams('abab', 'ab');        // [0, 1, 2]
findAnagrams('a', 'ab');           // []
```

## Constraints

- `1 <= s.length, p.length <= 3 * 10^4` (tests use `s.length = 10^5`)
- `s` and `p` consist of lowercase English letters.

## Target

O(n) time (n = `s.length`), O(1) space: a fixed-size window with 26 letter
counts, updated by one letter in and one letter out per step. The large-input
test (`s` of 10^5 chars, `p` of 5 * 10^4 chars) fails approaches that rebuild
or sort each window (O(n * m)).

## Interviewer follow-up

- Track a single "number of letters whose counts match" instead of comparing 26 slots each step.
- Permutation in String (LC 567): just return whether any anagram exists.
- What changes if the alphabet is all of Unicode?
