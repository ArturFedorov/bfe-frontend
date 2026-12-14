# 037. Word Search II (LeetCode 212)

**Difficulty:** Hard
**Topics:** Trie, Backtracking, Depth-First Search, Matrix

---

## Description

You are given an `m x n` grid of lowercase letters `board` and a list of distinct words
`words`. Return every word from the list that can be traced on the board.

A word is traced by starting at any cell and moving step by step to a horizontally or
vertically adjacent cell, reading one letter per cell. A single cell may be used at most
once within the same word. Each word appears at most once in the result; the order of the
result does not matter.

## Examples

```ts
findWords(
  [
    ['o', 'a', 'a', 'n'],
    ['e', 't', 'a', 'e'],
    ['i', 'h', 'k', 'r'],
    ['i', 'f', 'l', 'v'],
  ],
  ['oath', 'pea', 'eat', 'rain'],
); // ['eat', 'oath'] (any order)

findWords(
  [
    ['a', 'b'],
    ['c', 'd'],
  ],
  ['abcb'],
); // [] ('b' would be reused)
```

## Constraints

- `1 <= m, n <= 12`
- `1 <= words.length <= 3 * 10^4`
- `1 <= words[i].length <= 10`
- `board[i][j]` and `words[i]` consist of lowercase English letters.
- All strings in `words` are unique.

## Target

Build a trie of all words and run one DFS from every cell, walking the board and the trie
together so that shared prefixes are explored once. Prune: stop when the current path is
not a trie prefix, record a word when reached and unmark it, and detach trie branches that
become empty. Worst case O(m · n · 4 · 3^(L-1)) for max word length L, independent of the
number of words. The large-input test (12 x 12 board, ~2 * 10^4 words sharing a long
prefix) fails the approach of running single-word search once per word.

## Interviewer follow-up

- Why does removing found words / empty trie branches matter for performance?
- How would you parallelise or stream this if `words` were too large to fit in memory?
- Return the coordinates of the path for each word found.
