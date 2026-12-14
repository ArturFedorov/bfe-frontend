# 014. Word Ladder (LeetCode 127)

**Difficulty:** Hard
**Topics:** Breadth-First Search, Hash Table, String

---

## Description

You are given a start word `beginWord`, a target word `endWord`, and a
dictionary `wordList`. A **transformation sequence** starts at `beginWord`,
ends at `endWord`, and each step changes exactly one letter so that the new
word is in `wordList`. Every word after the first must come from `wordList`
(`beginWord` itself need not be in it).

Return the **number of words** in the shortest such sequence (counting both
`beginWord` and `endWord`), or `0` if no sequence exists — in particular, `0`
whenever `endWord` is not in `wordList`.

All words have the same length and use lowercase English letters only.

## Examples

```ts
ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']);
// 5  (hit -> hot -> dot -> dog -> cog)

ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']);
// 0  (cog is not in the list)

ladderLength('a', 'c', ['a', 'b', 'c']);
// 2  (a -> c)
```

## Constraints

- `1 <= beginWord.length <= 10`
- `endWord.length === beginWord.length`, every `wordList[i].length === beginWord.length`
- `1 <= wordList.length <= 5000`; words in `wordList` are distinct
- `beginWord !== endWord`

## Target

O(N · L²) time and O(N · L²) space (N words of length L): BFS from `beginWord`,
finding neighbours either through wildcard buckets (`h*t`, `*it`, ...) or by
substituting each letter with `a..z` and looking the result up in a set; mark
words visited when they are enqueued. The large tests use ~5000 words of length
12 and run full BFS sweeps, which an O(N² · L) "compare every pair of words"
neighbour search cannot finish in time.

## Interviewer follow-up

- Return all shortest transformation sequences (LC 126).
- Speed it up with bidirectional BFS — why does it help?
- What if each letter change has a different cost? (Dijkstra.)
