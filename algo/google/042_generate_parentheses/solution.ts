/** Returns all well-formed strings of n pairs of parentheses. */
export function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  const chars: string[] = [];

  // Only extend with brackets that keep the prefix valid, so no leaf is wasted.
  const build = (open: number, close: number): void => {
    if (chars.length === 2 * n) {
      result.push(chars.join(''));
      return;
    }
    if (open < n) {
      chars.push('(');
      build(open + 1, close);
      chars.pop();
    }
    if (close < open) {
      chars.push(')');
      build(open, close + 1);
      chars.pop();
    }
  };

  build(0, 0);
  return result;
}
