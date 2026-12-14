/** Returns all start indices in s where an anagram of p begins, in increasing order. */
export function findAnagrams(s: string, p: string): number[] {
  // diff[c] = count in window - count in p; `mismatched` counts letters with diff !== 0.
  const m = p.length;
  const result: number[] = [];
  if (m > s.length) return result;
  const diff = new Array<number>(26).fill(0);
  for (let i = 0; i < m; i++) {
    diff[p.charCodeAt(i) - 97]--;
    diff[s.charCodeAt(i) - 97]++;
  }
  let mismatched = diff.filter((d) => d !== 0).length;
  const bump = (c: number, delta: number): void => {
    if (diff[c] === 0) mismatched++;
    diff[c] += delta;
    if (diff[c] === 0) mismatched--;
  };
  if (mismatched === 0) result.push(0);
  for (let i = m; i < s.length; i++) {
    bump(s.charCodeAt(i) - 97, 1);
    bump(s.charCodeAt(i - m) - 97, -1);
    if (mismatched === 0) result.push(i - m + 1);
  }
  return result;
}
