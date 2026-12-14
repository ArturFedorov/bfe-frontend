class TrieNode {
  children = new Map<string, TrieNode>();
  isWord = false;
}

/** Prefix tree supporting insert, exact search and prefix search. */
export class Trie {
  private root = new TrieNode();

  /** Adds word to the trie. */
  insert(word: string): void {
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

  /** Returns true if word was inserted before. */
  search(word: string): boolean {
    return this.walk(word)?.isWord ?? false;
  }

  /** Returns true if any inserted word starts with prefix. */
  startsWith(prefix: string): boolean {
    return this.walk(prefix) !== null;
  }

  // Follows s character by character; null if the path breaks off.
  private walk(s: string): TrieNode | null {
    let node = this.root;
    for (const ch of s) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }
}
