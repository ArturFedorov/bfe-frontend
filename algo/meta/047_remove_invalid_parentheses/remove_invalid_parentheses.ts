/** Returns every distinct valid string obtainable by removing the minimum number of parentheses. */
export function removeInvalidParentheses(s: string): string[] {
  let removeClose = 0;
  let open = 0;

  for (const ch of s) {
    if (ch === '(') {
      open++;
    } else if (ch === ')') {
      if (open > 0) open--;
      else removeClose++;
    }
  }

  let removeOpen = open;

  const result = new Set<string>();

  function backtrack(
    index: number,
    path: string,
    balance: number,
    closeLeft: number,
    openLeft: number,
  ): void {
    if (index === s.length) {
      if (balance === 0 && closeLeft === 0 && openLeft === 0) {
        result.add(path);
      }

      return;
    }

    const ch = s[index];

    if (ch !== '(' && ch !== ')') {
      backtrack(index + 1, path + ch, balance, closeLeft, openLeft);
      return;
    }

    if (ch === '(' && openLeft > 0) {
      backtrack(index + 1, path, balance, closeLeft, openLeft - 1);
    }
    if (ch === ')' && closeLeft > 0) {
      backtrack(index + 1, path, balance, closeLeft - 1, openLeft);
    }

    if (ch === '(') {
      backtrack(index + 1, path + ch, balance + 1, closeLeft, openLeft);
    } else if (balance > 0) {
      backtrack(index + 1, path + ch, balance - 1, closeLeft, openLeft);
    }
  }

  backtrack(0, '', 0, removeClose, removeOpen);

  return [...result];
}
