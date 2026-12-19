function slot(ch: string): number {
  return ch.charCodeAt(0) - 'a'.charCodeAt(0);
}

/** Returns all start indices in s where an anagram of p begins, in increasing order. */
export function findAnagrams(s: string, p: string): number[] {
  const m = p.length;
  if (m > s.length) return [];

  const need: number[] = new Array(26).fill(0);
  const have: number[] = new Array(26).fill(0);

  for (const ch of p) need[slot(ch)]++;

  let matches = 0;
  for (let i = 0; i < need.length; i++) {
    if (need[i] === 0) matches++;
  }

  const result: number[] = [];

  for (let right = 0; right < s.length; right++) {
    const inSlot = slot(s[right]);
    if (have[inSlot] === need[inSlot]) matches--;
    have[inSlot]++;
    if (have[inSlot] === need[inSlot]) matches++;

    if (right + 1 > m) {
      const onSlot = slot(s[right - m]);
      if (have[onSlot] === need[onSlot]) matches--;
      have[onSlot]--;
      if (have[onSlot] === need[onSlot]) matches++;
    }

    if (matches === 26) result.push(right - m + 1);
  }

  return result;
}
