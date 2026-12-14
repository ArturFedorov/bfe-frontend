interface TrieNode {
  children: Map<string, TrieNode>;
  // Number of times the sentence ending here was entered; 0 if none ends here.
  count: number;
  sentence: string;
}

function createNode(): TrieNode {
  return { children: new Map(), count: 0, sentence: '' };
}

/** True if sentence a ranks above sentence b. */
function ranksAbove(a: TrieNode, b: TrieNode): boolean {
  if (a.count !== b.count) return a.count > b.count;
  return a.sentence < b.sentence;
}

/** Suggests the top 3 past sentences for the text typed so far. */
export class AutocompleteSystem {
  private readonly root: TrieNode = createNode();
  private buffer = '';
  // Trie node for the current buffer; null once the buffer has left the trie.
  private cursor: TrieNode | null;

  constructor(sentences: string[], times: number[]) {
    sentences.forEach((sentence, i) => this.record(sentence, times[i]));
    this.cursor = this.root;
  }

  /** Consumes one character; '#' records the sentence and returns []. */
  input(c: string): string[] {
    if (c === '#') {
      if (this.buffer.length > 0) this.record(this.buffer, 1);
      this.buffer = '';
      this.cursor = this.root;
      return [];
    }
    this.buffer += c;
    this.cursor = this.cursor?.children.get(c) ?? null;
    if (this.cursor === null) return [];

    // Walk the subtree iteratively, keeping the best three seen so far.
    const best: TrieNode[] = [];
    const stack: TrieNode[] = [this.cursor];
    while (stack.length > 0) {
      const node = stack.pop() as TrieNode;
      if (node.count > 0) {
        let i = best.length;
        while (i > 0 && ranksAbove(node, best[i - 1])) i--;
        if (i < 3) {
          best.splice(i, 0, node);
          if (best.length > 3) best.pop();
        }
      }
      for (const child of node.children.values()) stack.push(child);
    }
    return best.map((node) => node.sentence);
  }

  private record(sentence: string, times: number): void {
    let node = this.root;
    for (const ch of sentence) {
      let child = node.children.get(ch);
      if (!child) {
        child = createNode();
        node.children.set(ch, child);
      }
      node = child;
    }
    node.count += times;
    node.sentence = sentence;
  }
}
