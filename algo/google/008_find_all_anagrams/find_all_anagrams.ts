/** Returns all start indices in s where an anagram of p begins, in increasing order. */
export function findAnagrams(s: string, p: string): number[] {
  const m = p.length;
  const result: number[] = [];

  if (m > s.length) return result;

  const A = 'a'.charCodeAt(0);
  const pCount = new Array<number>(26).fill(0);
  const wCount = new Array<number>(26).fill(0);

  for (const ch of p) pCount[ch.charCodeAt(0) - A]++;

  const same = () => {
    for (let c = 0; c < 26; c++) if (pCount[c] !== wCount[c]) return false;
    return true;
  };

  for (let i = 0; i < s.length; i++) {
    wCount[s.charCodeAt(i) - A]++;
    if (i >= m) wCount[s.charCodeAt(i - m) - A]--;
    if (i >= m - 1 && same()) result.push(i - m + 1);
  }

  return result;
}
