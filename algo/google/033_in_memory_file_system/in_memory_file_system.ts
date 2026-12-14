/** In-memory file system with directories and appendable text files. */
export class FileSystem {
  /** Lists a directory's children sorted, or [name] if `path` is a file. */
  ls(path: string): string[] {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Creates the directory at `path`, including missing parents. */
  mkdir(path: string): void {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Creates the file (and parents) or appends `content` to it. */
  addContentToFile(filePath: string, content: string): void {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Returns the full content of the file at `filePath`. */
  readContentFromFile(filePath: string): string {
    // TODO: implement
    throw new Error('Not implemented');
  }
}
