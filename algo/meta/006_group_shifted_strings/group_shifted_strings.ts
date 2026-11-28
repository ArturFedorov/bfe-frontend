/** Groups strings that belong to the same shifting sequence. */
export function groupStrings(strings: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const str of strings) {
    let key = '';
    for (let i = 1; i < str.length; i++) {
      key += ((str.charCodeAt(i) - str.charCodeAt(i - 1) + 26) % 26) + ',';
    }
    const g = groups.get(key);
    if (g) g.push(str);
    else groups.set(key, [str]);
  }

  return [...groups.values()];
}
