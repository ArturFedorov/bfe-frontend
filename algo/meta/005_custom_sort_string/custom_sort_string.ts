/** Permutes `s` so that characters appearing in `order` follow that order. */
export function customSortString(order: string, s: string): string {
  const count = new Map<string, number>();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);

  let output: string[] = [];
  for (const ch of order) {
    const c = count.get(ch);
    if (c) {
      output.push(ch.repeat(c));
      count.delete(ch);
    }
  }

  for (const [ch, c] of count) output.push(ch.repeat(c));

  return output.join('');
}
