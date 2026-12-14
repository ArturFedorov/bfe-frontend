# 033. Design In-Memory File System (LeetCode 588)

**Difficulty:** Hard
**Topics:** Design, Hash Table, String, Trie, Sorting

---

## Description

Build an in-memory file system with directories and text files. Paths are
absolute, start with `/`, and use `/` as the separator; the root is `/`.
Names are non-empty and never contain `/`.

- `ls(path)` — if `path` is a **file**, return an array holding just the file's
  name. If it is a **directory**, return the names of its direct children
  (files and directories together) sorted in ascending lexicographic (ASCII)
  order; an empty directory gives `[]`.
- `mkdir(path)` — create the directory at `path`, creating any missing parent
  directories along the way (like `mkdir -p`). Creating one that already
  exists is a no-op.
- `addContentToFile(filePath, content)` — if the file does not exist, create
  it (and any missing parent directories) with `content`; otherwise **append**
  `content` to what it already holds.
- `readContentFromFile(filePath)` — return the file's full content.

You may assume every call is valid: `ls` and `readContentFromFile` target
paths that exist, and no path is used both as a file and as a directory.

## Examples

```ts
const fs = new FileSystem();
fs.ls('/'); // []
fs.mkdir('/a/b/c');
fs.addContentToFile('/a/b/c/d', 'hello');
fs.ls('/'); // ['a']
fs.readContentFromFile('/a/b/c/d'); // 'hello'
fs.addContentToFile('/a/b/c/d', ' world');
fs.readContentFromFile('/a/b/c/d'); // 'hello world'
fs.ls('/a/b/c/d'); // ['d']   (a file lists as its own name)
fs.ls('/a/b/c'); // ['d']
```

## Constraints

- `1 <= path.length, filePath.length <= 100`
- Names contain lowercase English letters (tests also use digits, uppercase,
  dots and hyphens to check ASCII ordering).
- `1 <= content.length <= 50`
- Up to `300` calls in total per LeetCode.

## Target

A **trie of path segments**: each node has a `Map` of children and, for
files, a content buffer. Every operation costs O(L) to walk a path of `L`
characters, plus O(k log k) for `ls` to sort a directory of `k` entries
(or keep children in a sorted structure). Appending must not rewrite the whole
path structure. No large-input test — correctness and the file-vs-directory
`ls` rule are what this exercise grades.

## Interviewer follow-up

- Add `rm(path)` and `mv(src, dst)`; what invariants must you keep?
- Make `ls` O(k) by keeping children sorted on insert — what does that cost `mkdir`?
- Support relative paths with `.` and `..` (LC 71 Simplify Path).
