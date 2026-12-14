/** Returns true if wildcard pattern p (with '?' and '*') matches all of s. */
export function isMatch(s: string, p: string): boolean {
  const m = s.length;
  const n = p.length;
  // row[j]: first i chars of s matched by first j chars of p (rolling over i).
  let row = new Array<boolean>(n + 1).fill(false);
  row[0] = true;
  for (let j = 1; j <= n && p[j - 1] === '*'; j++) {
    row[j] = true;
  }
  for (let i = 1; i <= m; i++) {
    const next = new Array<boolean>(n + 1).fill(false);
    for (let j = 1; j <= n; j++) {
      const pc = p[j - 1];
      if (pc === '*') {
        next[j] = next[j - 1] || row[j];
      } else if (pc === '?' || pc === s[i - 1]) {
        next[j] = row[j - 1];
      }
    }
    row = next;
  }
  return row[n];
}
