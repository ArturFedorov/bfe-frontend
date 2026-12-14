# 025. Meeting Rooms III (LeetCode 2402)

**Difficulty:** Hard
**Topics:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation

---

## Description

There are `n` rooms numbered `0` to `n - 1`. `meetings[i] = [start, end]` is a meeting
over the half-open interval `[start, end)`; all start times are distinct. Process the
meetings in order of start time with these rules:

1. A meeting takes the **lowest-numbered** room that is free at its start time.
2. If no room is free, the meeting waits until a room frees up, then takes the room
   that frees **earliest** (lowest number on ties). It keeps its original
   **duration**, so it ends at `freeTime + (end - start)`.
3. When several waiting meetings compete for a room, the one with the earlier
   original start goes first.

Return the room that hosted the most meetings, the lowest number on ties.

## Examples

```ts
mostBooked(2, [[0, 10], [1, 5], [2, 7], [3, 4]]); // 0
mostBooked(3, [[1, 20], [2, 10], [3, 5], [4, 9], [6, 8]]); // 1
```

## Constraints

- `1 <= n <= 100`
- `1 <= meetings.length <= 10^5`
- `0 <= start < end <= 5 * 10^5`, all `start` values distinct.
- Input is not necessarily sorted by start.

## Target

O(m log m + m log n) time, O(n) space with two min-heaps: free rooms keyed by id, and
busy rooms keyed by `(endTime, id)`. Before each meeting, move every busy room with
`endTime <= start` to the free heap. The large test runs 10^5 random meetings on 100
rooms. Delayed end times grow past `5 * 10^5` but stay well within safe integers.

## Interviewer follow-up

- Why can't you keep a single heap of rooms by end time? (A room freed earlier is not
  necessarily the lowest-numbered free room.)
- Return each meeting's actual start time, or the total delay.
- Meeting Rooms II (LC 253): minimum rooms so that nobody waits.
