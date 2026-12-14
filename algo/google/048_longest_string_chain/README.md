# 048. Longest String Chain (LeetCode 1048)

**Difficulty:** Medium
**Topics:** Array, Hash Map, String, Dynamic Programming, Sorting

---

## Description

Word `a` is a **predecessor** of word `b` when you can insert exactly one letter
anywhere into `a` (without reordering its other letters) and get `b`. For
example, `'abc'` is a predecessor of `'abac'`, while `'cba'` is not a
predecessor of `'bcad'`.

A **word chain** is a sequence `w1, w2, …, wk` (with `k >= 1`) in which each word
is a predecessor of the next one. A single word is a chain of length 1.

Given a list of `words`, pick words from it to form the longest possible chain
and return that chain's length.

## Examples

```ts
longestStrChain(['a', 'b', 'ba', 'bca', 'bda', 'bdca']); // 4  (a -> ba -> bda -> bdca)
longestStrChain(['xbc', 'pcxbcf', 'xb', 'cxbc', 'pcxbc']); // 5  (xb -> xbc -> cxbc -> pcxbc -> pcxbcf)
longestStrChain(['abcd', 'dbqca']); // 1  (letters may not be rearranged)
```

## Constraints

- `1 <= words.length <= 1000` (one test uses 8191 words)
- `1 <= words[i].length <= 16`
- Words consist of lowercase English letters.

## Target

O(n · L²) time (n words, L = max length: L deletions per word, each building an
O(L) string), O(n · L) space.

- **State:** `chain[w]` = length of the longest chain that ends with word `w`.
- **Transition:** process words by increasing length;
  `chain[w] = 1 + max chain[w without letter i]` over every position `i` whose
  deletion yields a word already in the map.
- **Base case:** every word on its own is a chain of length 1.

The large-input test (all 8191 non-empty subsequences of a 13-letter word)
makes un-memoised DFS over chains explore factorially many paths, and makes
pairwise "is predecessor" checks across all word pairs needlessly slow.

## Interviewer follow-up

- Return one longest chain itself, not just its length (remember which
  predecessor produced each word's best value and walk back).
- Why is generating the L deletions of each word better than comparing every
  pair of words? When could the pairwise approach win?
- Could you do it top-down (memoised DFS from each word) instead of sorting by
  length? What changes?
