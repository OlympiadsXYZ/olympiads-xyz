import { readFileSync } from 'fs';
import { sync } from 'glob';
import ordering from '../../../content/ordering';
import pages from '../../../content/zhou-ideas.json';

const modules = new Map<string, string>();
for (const path of sync('content/[1-7]_*/**/*.mdx')) {
  const text = readFileSync(path, 'utf8');
  const id = text.match(/^id: ['"]?([\w-]+)/m)?.[1];
  if (id) modules.set(id, text);
}

test('each numbered Zhou idea occurs once in its advanced chapter, before practice', () => {
  const expected = Object.entries(pages).flatMap(([code, starts]) =>
    starts.map((_, i) => code + '.' + (i + 1))
  );
  expect(Object.keys(pages)).toHaveLength(43);
  expect(expected).toHaveLength(221);
  const advanced: string[] = [];
  for (const chapter of Object.values(ordering).flat()) {
    if (!chapter.levels) continue;
    for (const id of chapter.items) {
      const text = modules.get(id);
      if (!text) throw new Error('Missing module ' + id);
      const [lesson, practice] = text.split(/^## Задачи\s*$/m);
      const boxes = lesson.match(/<Idea\s+[^>]*>/g) ?? [];
      if (!boxes.length || !practice || /<Idea\b/.test(practice)) {
        throw new Error('Expected inline ideas before practice in ' + id);
      }
      const sources = boxes.flatMap(tag => {
        const ref = tag.match(/\bzhou="([^"]+)"/)?.[1];
        if (!ref && /\bzhou=/.test(tag)) {
          throw new Error('Invalid reference in ' + id);
        }
        return ref ? [ref] : [];
      });
      expect(new Set(sources).size).toBe(sources.length);
      for (const ref of sources) {
        expect(expected).toContain(ref);
        if (chapter.levels.includes('olymp')) {
          if (chapter.name.split(' · ').pop() !== ref.split('.')[0]) {
            throw new Error('Wrong chapter for ' + ref + ' in ' + id);
          }
          advanced.push(ref);
        }
      }
    }
  }
  expect(advanced.sort()).toEqual(expected.sort());
});
