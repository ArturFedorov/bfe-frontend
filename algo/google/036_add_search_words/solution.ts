class TrieNode {
  children = new Map<string, TrieNode>();
  isWord = false;
}

/** Word dictionary whose search supports '.' as a single-letter wildcard. */
export class WordDictionary {
  private root = new TrieNode();

  /** Stores word in the dictionary. */
  addWord(word: string): void {
    let node = this.root;
    for (const ch of word) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
    }
    node.isWord = true;
  }

  /** Returns true if some stored word matches pattern ('.' matches any letter). */
  search(word: string): boolean {
    // DFS over the trie; a '.' fans out to every existing child.
    const dfs = (node: TrieNode, i: number): boolean => {
      if (i === word.length) return node.isWord;
      const ch = word[i];
      if (ch !== '.') {
        const next = node.children.get(ch);
        return next !== undefined && dfs(next, i + 1);
      }
      for (const child of node.children.values()) {
        if (dfs(child, i + 1)) return true;
      }
      return false;
    };
    return dfs(this.root, 0);
  }
}
