/** Returns every distinct valid string obtainable by removing the minimum number of parentheses. */
export function removeInvalidParentheses(s: string): string[] {
  let removeOpen = 0;
  let removeClose = 0;

  for (const ch of s) {
    if (ch === '(') {
      removeOpen++;
    } else if (ch === ')') {
      if (removeOpen > 0) removeOpen--;
      else removeClose++;
    }
  }

  const result = new Set<string>();

  function backtrack(
    index: number,
    path: string,
    balance: number,
    open: number,
    close: number,
  ): void {
    if (index === s.length) {
      if (open === 0 && close === 0 && balance === 0) {
        result.add(path);
      }
      return;
    }

    const ch = s[index];

    if (ch === '(') {
      if (open > 0) backtrack(index + 1, path, balance, open - 1, close);
      backtrack(index + 1, path + ch, balance + 1, open, close);
    } else if (ch === ')') {
      if (close > 0) backtrack(index + 1, path, balance, open, close - 1);
      if (balance > 0)
        backtrack(index + 1, path + ch, balance - 1, open, close);
    } else {
      backtrack(index + 1, path + ch, balance, open, close);
    }
  }

  backtrack(0, '', 0, removeOpen, removeClose);

  return [...result];
}
