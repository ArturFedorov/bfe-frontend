# 006. Bulls and Cows (LeetCode 299)

**Difficulty:** Medium
**Topics:** Hash Table, String, Counting

---

## Description

You are playing Bulls and Cows. `secret` and `guess` are digit strings of equal
length. Compare them and produce a hint `"xAyB"`:

- `x` (**bulls**) is the number of positions where the guess digit equals the
  secret digit at the same position.
- `y` (**cows**) is the number of guess digits that appear in the secret but in
  a different position. Each secret digit can be matched at most once, and
  digits already counted as bulls are not reused as cows.

Both strings may contain repeated digits.

## Examples

```ts
getHint('1807', '7810'); // '1A3B'
getHint('1123', '0111'); // '1A1B'
getHint('1234', '1234'); // '4A0B'
```

## Constraints

- `1 <= secret.length, guess.length <= 1000`
- `secret.length === guess.length`
- Both strings contain only digits `0-9`.

## Target

O(n) time, O(1) space (a 10-slot counter). A single pass works: for a
non-bull pair, the secret digit "owes" the guess one, and vice versa.

## Interviewer follow-up

- Do it in a single pass with one counter array.
- Write the guesser: a strategy that always finds a 4-digit secret in few guesses (Knuth's minimax for Mastermind).
- Support an arbitrary alphabet (letters) instead of digits.
