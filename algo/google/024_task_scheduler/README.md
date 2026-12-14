# 024. Task Scheduler (LeetCode 621)

**Difficulty:** Medium
**Topics:** Array, Hash Table, Greedy, Sorting, Heap, Counting

---

## Description

A CPU must run a list of tasks, each labelled with an uppercase letter. Each task takes
one time unit, and in each unit the CPU either runs one task or sits idle. Tasks may
run in any order, but two runs of the **same** label must be at least `n` units
apart (there must be at least `n` other units between them). Return the fewest total
units needed to finish every task.

## Examples

```ts
leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 2); // 8   (A B _ A B _ A B)
leastInterval(['A', 'C', 'A', 'B', 'D', 'B'], 1); // 6   (no idling needed)
leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 3); // 10  (A B _ _ A B _ _ A B)
```

## Constraints

- `1 <= tasks.length <= 10^4` on LeetCode; tests go up to `10^5`.
- `tasks[i]` is an uppercase English letter.
- `0 <= n <= 100`

## Target

O(T) time, O(1) space (26 counters). With `maxFreq` the highest count and `maxCount`
the number of labels that reach it, the answer is
`max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount)`. A max-heap simulation over
cooldown windows also passes. The large test uses 10^5 tasks.

## Interviewer follow-up

- Return an actual schedule (with idles), not just its length.
- Tasks must run in the given order (LC 2365 Task Scheduler II).
- Explain why the formula is tight: when are idle slots fully absorbed?
