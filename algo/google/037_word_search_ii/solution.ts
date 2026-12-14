class TrieNode {
  children = new Map<string, TrieNode>();
  word: string | null = null;
}

/** Returns every word from words that can be traced on the board via adjacent cells. */
export function findWords(board: string[][], words: string[]): string[] {
  const root = new TrieNode();
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
    }
    node.word = w;
  }

  const m = board.length;
  const n = board[0].length;
  const result: string[] = [];

  // Walk board and trie together; prune finished branches so they are never revisited.
  const dfs = (r: number, c: number, parent: TrieNode): void => {
    const ch = board[r][c];
    const node = parent.children.get(ch);
    if (!node) return;
    if (node.word !== null) {
      result.push(node.word);
      node.word = null;
    }
    board[r][c] = '#';
    if (r > 0) dfs(r - 1, c, node);
    if (r < m - 1) dfs(r + 1, c, node);
    if (c > 0) dfs(r, c - 1, node);
    if (c < n - 1) dfs(r, c + 1, node);
    board[r][c] = ch;
    if (node.children.size === 0 && node.word === null)
      parent.children.delete(ch);
  };

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) dfs(r, c, root);
  }
  return result;
}
