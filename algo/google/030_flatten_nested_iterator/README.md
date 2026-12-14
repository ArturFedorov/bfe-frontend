# 030. Flatten Nested List Iterator (LeetCode 341)

**Difficulty:** Medium
**Topics:** Design, Stack, Iterator, Depth-First Search, Queue

---

## Description

A nested list is an array whose entries are integers or further nested lists,
to any depth. Implement an iterator that yields all the integers in the order
they appear when the structure is read left to right (a pre-order walk).

LeetCode wraps every entry in a `NestedInteger` object; here the input is a
plain nested array instead, typed as:

```ts
type NestedList = Array<number | NestedList>;
```

- `constructor(list)` — takes the nested list.
- `hasNext()` — returns `true` while at least one integer remains.
- `next()` — returns the next integer. It is only called when `hasNext()`
  would return `true`.

`hasNext()` may be called any number of times in a row, and `next()` may be
called without a preceding `hasNext()`. Empty inner lists contribute nothing.
Do not mutate the input.

## Examples

```ts
const it = new NestedIterator([[1, 1], 2, [1, 1]]);
const out: number[] = [];
while (it.hasNext()) out.push(it.next());
// out = [1, 1, 2, 1, 1]

// [1, [4, [6]]]          -> [1, 4, 6]
// [[], [[]], 3, [[], 4]] -> [3, 4]
// [[[]]]                 -> []   (hasNext() is false straight away)
```

## Constraints

- `1 <= list.length <= 500` per LeetCode; nesting depth up to `10^5` in tests.
- Integers are in `[-10^6, 10^6]`.

## Target

O(1) amortized per `next`/`hasNext`, O(d) extra space for nesting depth `d`:
keep an explicit **stack of (list, index) cursors** and advance it lazily in
`hasNext()` until the top cursor points at an integer. Flattening everything
up front in the constructor is the acceptable fallback (O(n) space) — say so.
The deep-nesting test (10^5 levels) overflows the call stack for a recursive
flatten.

## Interviewer follow-up

- Why lazy? What if the nested structure is huge or streamed and the caller stops after a few values?
- Implement `remove()` / `peek()` on the iterator.
- Flatten a 2D vector iterator (LC 251) and a zigzag iterator over k lists (LC 281).
