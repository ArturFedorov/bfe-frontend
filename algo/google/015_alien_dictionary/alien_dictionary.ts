/** Returns a letter order consistent with the sorted alien word list, or '' if none exists. */
export function alienOrder(words: string[]): string {
  const graph = new Map<string, Set<string>>();
  const inDegree = new Map<string, number>();

  for (const word of words) {
    for (const ch of word) {
      if (!graph.has(ch)) {
        graph.set(ch, new Set());
        inDegree.set(ch, 0);
      }
    }
  }

  for (let i = 0; i < words.length - 1; i++) {
    const a = words[i];
    const b = words[i + 1];
    const len = Math.min(a.length, b.length);
    let found = false;

    for (let j = 0; j < len; j++) {
      if (a[j] !== b[j]) {
        const from = a[j];
        const to = b[j];

        if (!graph.get(from)!.has(to)) {
          graph.get(from)!.add(to);
          inDegree.set(to, inDegree.get(to)! + 1);
        }

        found = true;
        break;
      }
    }

    if (!found && a.length > b.length) return '';
  }

  const queue: string[] = [];
  for (const [ch, deg] of inDegree) {
    if (deg === 0) queue.push(ch);
  }

  const result: string[] = [];
  for (let head = 0; head < queue.length; head++) {
    const ch = queue[head];
    result.push(ch);

    for (const next of graph.get(ch)!) {
      const deg = inDegree.get(next)! - 1;
      inDegree.set(next, deg);
      if (deg === 0) queue.push(next);
    }
  }

  return result.length === graph.size ? result.join('') : '';
}
