import { FileSystem } from './in_memory_file_system';

describe('FileSystem', () => {
  it('runs the README example', () => {
    const fs = new FileSystem();
    expect(fs.ls('/')).toEqual([]);
    fs.mkdir('/a/b/c');
    fs.addContentToFile('/a/b/c/d', 'hello');
    expect(fs.ls('/')).toEqual(['a']);
    expect(fs.readContentFromFile('/a/b/c/d')).toBe('hello');
    fs.addContentToFile('/a/b/c/d', ' world');
    expect(fs.readContentFromFile('/a/b/c/d')).toBe('hello world');
    expect(fs.ls('/a/b/c/d')).toEqual(['d']);
    expect(fs.ls('/a/b/c')).toEqual(['d']);
  });

  it('lists an empty directory as []', () => {
    const fs = new FileSystem();
    fs.mkdir('/empty');
    expect(fs.ls('/empty')).toEqual([]);
  });

  it('creates intermediate directories with mkdir', () => {
    const fs = new FileSystem();
    fs.mkdir('/x/y/z');
    expect(fs.ls('/')).toEqual(['x']);
    expect(fs.ls('/x')).toEqual(['y']);
    expect(fs.ls('/x/y')).toEqual(['z']);
    expect(fs.ls('/x/y/z')).toEqual([]);
  });

  it('treats mkdir of an existing directory as a no-op', () => {
    const fs = new FileSystem();
    fs.mkdir('/a/b');
    fs.addContentToFile('/a/b/f', 'data');
    fs.mkdir('/a/b');
    fs.mkdir('/a');
    expect(fs.ls('/a/b')).toEqual(['f']);
    expect(fs.readContentFromFile('/a/b/f')).toBe('data');
  });

  it('creates missing parent directories when adding a file', () => {
    const fs = new FileSystem();
    fs.addContentToFile('/p/q/file.txt', 'x');
    expect(fs.ls('/p')).toEqual(['q']);
    expect(fs.ls('/p/q')).toEqual(['file.txt']);
  });

  it('lists files and directories together in ASCII order', () => {
    const fs = new FileSystem();
    fs.mkdir('/root/b');
    fs.addContentToFile('/root/a', '1');
    fs.mkdir('/root/c');
    fs.addContentToFile('/root/B', '2');
    fs.mkdir('/root/a.txt');
    fs.addContentToFile('/root/10', '3');
    fs.addContentToFile('/root/9', '4');
    expect(fs.ls('/root')).toEqual(['10', '9', 'B', 'a', 'a.txt', 'b', 'c']);
  });

  it('lists a file at the root as its own name', () => {
    const fs = new FileSystem();
    fs.addContentToFile('/readme', 'hi');
    expect(fs.ls('/readme')).toEqual(['readme']);
    expect(fs.ls('/')).toEqual(['readme']);
  });

  it('appends across many calls', () => {
    const fs = new FileSystem();
    for (let i = 0; i < 10; i++) fs.addContentToFile('/log', String(i));
    expect(fs.readContentFromFile('/log')).toBe('0123456789');
  });

  it('keeps files with the same name in different directories apart', () => {
    const fs = new FileSystem();
    fs.addContentToFile('/a/f', 'one');
    fs.addContentToFile('/b/f', 'two');
    fs.addContentToFile('/a/b/f', 'three');
    expect(fs.readContentFromFile('/a/f')).toBe('one');
    expect(fs.readContentFromFile('/b/f')).toBe('two');
    expect(fs.readContentFromFile('/a/b/f')).toBe('three');
    expect(fs.ls('/a')).toEqual(['b', 'f']);
  });

  it('does not list grandchildren', () => {
    const fs = new FileSystem();
    fs.mkdir('/a/b/c');
    fs.addContentToFile('/a/x', 'y');
    expect(fs.ls('/a')).toEqual(['b', 'x']);
  });

  it('handles a deep path', () => {
    const fs = new FileSystem();
    const dirs = Array.from({ length: 40 }, (_, i) => `d${i}`);
    const dir = '/' + dirs.join('/');
    fs.mkdir(dir);
    fs.addContentToFile(`${dir}/leaf`, 'deep');
    expect(fs.ls(dir)).toEqual(['leaf']);
    expect(fs.readContentFromFile(`${dir}/leaf`)).toBe('deep');
    expect(fs.ls('/')).toEqual(['d0']);
  });

  it('keeps independent instances separate', () => {
    const a = new FileSystem();
    const b = new FileSystem();
    a.mkdir('/only-in-a');
    expect(b.ls('/')).toEqual([]);
  });
});
