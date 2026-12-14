# 015. Alien Dictionary (LeetCode 269)

**Difficulty:** Hard
**Topics:** Graph, Topological Sort, Breadth-First Search, String

---

## Description

An alien language uses a subset of the lowercase English letters, but in an
unknown order. You are given `words`, a list of words from that language that
is claimed to be **sorted lexicographically** under the alien order.

Lexicographic order works as usual: compare two words at the first position
where they differ, and the word with the earlier letter (in alien order) comes
first; if one word is a proper prefix of the other, the shorter word comes first.

Return a string containing **every letter that appears in `words`, exactly
once**, arranged in an order consistent with the list. If several orders are
consistent, return any of them. If no order is consistent — the list
contradicts itself (a cycle), or a longer word appears before its own prefix —
return `''`.

## Examples

```ts
alienOrder(['wrt', 'wrf', 'er', 'ett', 'rftt']); // 'wertf'
alienOrder(['z', 'x']);                          // 'zx'
alienOrder(['z', 'x', 'z']);                     // ''  (z < x and x < z)
alienOrder(['abc', 'ab']);                       // ''  (prefix after the longer word)
alienOrder(['ab', 'cd']);                        // any order with a before c, e.g. 'abcd' or 'bdac'
```

## Constraints

- `1 <= words.length <= 100` per LeetCode (tests go up to 2000)
- `1 <= words[i].length <= 100`
- `words[i]` consists of lowercase English letters

## Target

O(C) time, where C is the total number of characters, plus O(1) for the at most
26 × 26 edges: compare only **adjacent** words, take the first differing letter
pair as an edge, then topologically sort (Kahn's BFS or DFS with cycle
colouring). Tests accept any valid order: they check the result contains each
letter exactly once and satisfies every adjacent-pair constraint. The largest
test (2000 words over all 26 letters) rules out trying letter permutations.

## Interviewer follow-up

- Return whether the order is **unique** (Kahn's queue never holds more than one letter).
- Given the alien order, verify that a list is sorted (LC 953).
- Why is comparing only adjacent pairs enough? (Sortedness is transitive.)
