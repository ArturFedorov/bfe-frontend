# 036. Design Add and Search Words Data Structure (LeetCode 211)

**Difficulty:** Medium
**Topics:** Trie, Design, Depth-First Search, String

---

## Description

Design a dictionary of lowercase words with two operations:

- `addWord(word)` stores `word`.
- `search(pattern)` returns `true` if some stored word matches `pattern` exactly. The
  pattern may contain `'.'`, which matches any single letter. A match must have the same
  length as the pattern.

## Examples

```ts
const dict = new WordDictionary();
dict.addWord('bad');
dict.addWord('dad');
dict.addWord('mad');
dict.search('pad'); // false
dict.search('bad'); // true
dict.search('.ad'); // true
dict.search('b..'); // true
```

## Constraints

- `1 <= word.length <= 25`
- `word` in `addWord` consists of lowercase letters.
- `pattern` in `search` consists of lowercase letters and `'.'`; at most 2 dots per query
  on LeetCode (tests also use patterns made only of dots).
- At most `10^4` calls in total (tests go up to ~1.5 * 10^5).

## Target

`addWord` in O(L). `search` in O(L) for patterns without dots; each dot branches into at
most 26 children, so a trie limits the work to the paths that actually exist. The
large-input test adds 5 * 10^4 words and runs 10^5 searches, which fails an approach that
compares the pattern against every stored word.

## Interviewer follow-up

- Support `'*'` matching any sequence of letters (including empty).
- Return the number of stored words matching the pattern, or the list of them.
- How does the worst case change if a pattern is all dots, and how could you index by
  length to speed that up?
