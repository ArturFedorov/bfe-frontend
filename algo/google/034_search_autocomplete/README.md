# 034. Design Search Autocomplete System (LeetCode 642)

**Difficulty:** Hard
**Topics:** Design, Trie, String, Sorting, Heap (Priority Queue), Data Stream

---

## Description

Build the suggestion engine behind a search box. It starts with a history of
sentences, each with the number of times it was searched (`sentences[i]` was
typed `times[i]` times). The user then types one character at a time.

`input(c)`:

- If `c` is `'#'`, the user has finished a sentence: the sentence typed since
  the last `'#'` is recorded in the history (its count goes up by one; a new
  sentence starts at count `1`), the typed buffer is cleared, and `[]` is
  returned.
- Otherwise `c` is appended to the typed buffer, and the method returns up to
  **three** history sentences that **start with** the whole buffer, ordered by
  count (**highest first**); ties are broken by plain ASCII string comparison
  (smaller first — so `' '` sorts before letters, and a sentence sorts before
  any longer sentence it is a prefix of). If none match, return `[]`.

## Examples

```ts
const ac = new AutocompleteSystem(
  ['hello world', 'help', 'hello', 'hero'],
  [4, 4, 2, 1],
);
ac.input('h'); // ['hello world', 'help', 'hello']  (4, 4 tie broken by ASCII)
ac.input('e'); // ['hello world', 'help', 'hello']
ac.input('r'); // ['hero']
ac.input('#'); // []   ('her' is now in the history with count 1)
ac.input('h'); // ['hello world', 'help', 'hello']
ac.input('e'); // ['hello world', 'help', 'hello']
ac.input('r'); // ['her', 'hero']  (both count 1; 'her' < 'hero')
ac.input('x'); // []
ac.input('#'); // []   ('herx' recorded)
```

## Constraints

- `sentences.length == times.length`, `1 <= sentences.length <= 100`
- `1 <= sentences[i].length <= 100`, `1 <= times[i] <= 50`
- Sentences and inputs use lowercase English letters and `' '`; `c` may also
  be `'#'`. Initial sentences are distinct.
- Up to `5000` calls to `input` per LeetCode; every typed sentence ends with
  `'#'` before the session ends (not enforced).

## Target

A **trie** over the history: each sentence-ending node stores its count. Keep
a pointer to the trie node for the current buffer, so each keystroke moves one
step (and once the buffer leaves the trie, later keystrokes are O(1) until
`'#'`). Collect the sentences under that node and pick the top 3 — O(m log 3)
with a bounded heap, or O(m log m) with a sort, for `m` matching sentences.
`'#'` inserts in O(length). No large-input test; the grading is about the
ordering rules and the `'#'` bookkeeping.

## Interviewer follow-up

- Cache the top 3 at every trie node so a keystroke is O(1) — how do you update the caches when a count changes?
- Millions of users: how would you shard the trie, and how fresh do counts need to be?
- Support backspace.
