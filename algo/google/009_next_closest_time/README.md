# 009. Next Closest Time (LeetCode 681)

**Difficulty:** Medium
**Topics:** String, Enumeration, Simulation

---

## Description

You are given a valid 24-hour time `"HH:MM"`. Using only the digits that already
appear in it (each digit may be reused any number of times), build the next
time that comes strictly **after** it on the clock. If no later time today can
be formed, wrap around to the earliest such time tomorrow — which may be the
same time again (e.g. `"11:11"`).

The result must also be a valid `"HH:MM"` (`00 <= HH <= 23`, `00 <= MM <= 59`),
zero-padded.

## Examples

```ts
nextClosestTime('19:34'); // '19:39'  (5 minutes later)
nextClosestTime('23:59'); // '22:22'  (tomorrow)
nextClosestTime('11:11'); // '11:11'  (exactly 24 hours later)
```

## Constraints

- `time` is a valid time in the form `"HH:MM"`.

## Target

O(1): at most 1440 minutes to simulate, or `4^4 = 256` digit combinations to
enumerate. No large-input test (the input size is fixed).

## Interviewer follow-up

- Enumerate the 256 digit combinations vs. step minute-by-minute: which is cleaner and why?
- Return the **previous** closest time instead.
- Generalise to `"HH:MM:SS"`.
