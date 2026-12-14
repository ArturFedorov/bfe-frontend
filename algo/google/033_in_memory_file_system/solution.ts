interface Node {
  children: Map<string, Node>;
  // null for directories; chunks are joined lazily on read.
  content: string[] | null;
}

function createNode(): Node {
  return { children: new Map(), content: null };
}

/** In-memory file system with directories and appendable text files. */
export class FileSystem {
  // A trie keyed by path segment.
  private readonly root: Node = createNode();

  /** Lists a directory's children sorted, or [name] if `path` is a file. */
  ls(path: string): string[] {
    const parts = this.split(path);
    const node = this.walk(parts);
    if (node.content !== null) return [parts[parts.length - 1]];
    return [...node.children.keys()].sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0,
    );
  }

  /** Creates the directory at `path`, including missing parents. */
  mkdir(path: string): void {
    this.walk(this.split(path));
  }

  /** Creates the file (and parents) or appends `content` to it. */
  addContentToFile(filePath: string, content: string): void {
    const node = this.walk(this.split(filePath));
    if (node.content === null) node.content = [];
    node.content.push(content);
  }

  /** Returns the full content of the file at `filePath`. */
  readContentFromFile(filePath: string): string {
    const node = this.walk(this.split(filePath));
    return node.content === null ? '' : node.content.join('');
  }

  private split(path: string): string[] {
    return path.split('/').filter((part) => part.length > 0);
  }

  /** Walks the segments, creating missing nodes as directories. */
  private walk(parts: string[]): Node {
    let node = this.root;
    for (const part of parts) {
      let child = node.children.get(part);
      if (!child) {
        child = createNode();
        node.children.set(part, child);
      }
      node = child;
    }
    return node;
  }
}
