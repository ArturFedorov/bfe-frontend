/** Returns a letter order consistent with the sorted alien word list, or '' if none exists. */
export function alienOrder(words: string[]): string {
  const adj = new Map<string, Set<string>>();
  const indegree = new Map<string, number>();
  for (const word of words) {
    for (const ch of word) {
      if (!adj.has(ch)) {
        adj.set(ch, new Set());
        indegree.set(ch, 0);
      }
    }
  }

  // Only adjacent words carry information; the first differing letter is an edge.
  for (let i = 0; i + 1 < words.length; i++) {
    const a = words[i];
    const b = words[i + 1];
    const len = Math.min(a.length, b.length);
    let j = 0;
    while (j < len && a[j] === b[j]) j++;
    if (j === len) {
      if (a.length > b.length) return '';
      continue;
    }
    const out = adj.get(a[j]) as Set<string>;
    if (!out.has(b[j])) {
      out.add(b[j]);
      indegree.set(b[j], (indegree.get(b[j]) as number) + 1);
    }
  }

  // Kahn's algorithm; leftover letters mean a cycle.
  const queue: string[] = [];
  for (const [ch, deg] of indegree) if (deg === 0) queue.push(ch);
  let order = '';
  for (let head = 0; head < queue.length; head++) {
    const ch = queue[head];
    order += ch;
    for (const next of adj.get(ch) as Set<string>) {
      const deg = (indegree.get(next) as number) - 1;
      indegree.set(next, deg);
      if (deg === 0) queue.push(next);
    }
  }

  return order.length === adj.size ? order : '';
}
