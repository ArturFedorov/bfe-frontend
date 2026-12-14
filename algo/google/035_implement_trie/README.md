# 035. Implement Trie (Prefix Tree) (LeetCode 208)

**Difficulty:** Medium
**Topics:** Trie, Design, Hash Map, String

---

## Description

Design a prefix tree that stores lowercase words and supports three operations:

- `insert(word)` adds `word` to the structure (inserting the same word twice is harmless).
- `search(word)` returns `true` only if exactly `word` was inserted before.
- `startsWith(prefix)` returns `true` if at least one inserted word begins with `prefix`
  (a word counts as its own prefix).

## Examples

```ts
const trie = new Trie();
trie.insert('apple');
trie.search('apple');   // true
trie.search('app');     // false ('app' is only a prefix so far)
trie.startsWith('app'); // true
trie.insert('app');
trie.search('app');     // true
```

## Constraints

- `1 <= word.length, prefix.length <= 2000`
- `word` and `prefix` consist of lowercase English letters.
- At most `3 * 10^4` calls in total (tests go up to ~2 * 10^5).

## Target

O(L) per operation where L is the length of the argument; O(total characters inserted)
space. The large-input test inserts 5 * 10^4 words and runs 10^5 prefix queries, which
fails an approach that scans every stored word per query.

## Interviewer follow-up

- Add `countWordsEqualTo(word)`, `countWordsStartingWith(prefix)` and `erase(word)` (LC 1804).
- Return the top-3 lexicographically smallest words with a given prefix (autocomplete, LC 1268).
- Array of 26 children vs `Map` children: memory/speed trade-offs, and what changes for Unicode.
