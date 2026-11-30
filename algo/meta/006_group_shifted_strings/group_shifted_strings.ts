/** Groups strings that belong to the same shifting sequence. */
export function groupStrings(strings: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const s of strings) {
    const diffs: number[] = [];

    for (let i = 1; i < s.length; i++) {
      diffs.push((s.charCodeAt(i) - s.charCodeAt(i - 1) + 26) % 26);
    }
    const key = diffs.join(',');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(s);
  }

  return [...groups.values()];
}
