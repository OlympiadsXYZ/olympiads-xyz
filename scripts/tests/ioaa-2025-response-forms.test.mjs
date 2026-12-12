import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

test('Mumbai data-analysis response forms match the archived source and published tasks', () => {
  const id = 'ioaa-2025-data-analysis-questions';
  const relative = `content/problems/astronomy/IOAA/2025/${id}.json`;
  const { paper, problems } = JSON.parse(
    fs.readFileSync(new URL(`../../${relative}`, import.meta.url))
  );
  const url =
    'https://ioaa2025.in/wp-content/uploads/2025/11/Data-Analysis-Summary-Answersheet.pdf';
  assert.deepEqual(
    problems.map(problem => problem.id),
    [`${id}-pd01`, `${id}-pd02`]
  );
  for (const problem of problems) {
    const render = (p, task) =>
      problemMdx(p, task, { eligible: true }, relative);
    const mdx = render(paper, problem);
    assert.equal(mdx.split(url).length, 2);
    assert.ok(mdx.includes('D01, pages 1–6; D02, pages 7–10'));
    assert.ok(
      mdx.includes('The archived four-page summary answersheet covers D02.')
    );
    assert.ok(!mdx.includes(paper.caveat));
    for (const changed of [
      { ...paper, id: 'ioaa-2025-theory-questions' },
      { ...paper, source: { archiveKey: 'another edition' } },
      { ...paper, caveat: 'Updated source note' },
    ]) {
      assert.equal(resourceNoteFor(changed, problem.id), null);
      const fallback = render(changed, problem);
      assert.ok(!fallback.includes(url));
      assert.ok(fallback.includes(changed.caveat));
    }
    const unrelated = { ...problem, id: `${id}-pd03` };
    assert.equal(resourceNoteFor(paper, unrelated.id), null);
    assert.ok(!render(paper, unrelated).includes(url));
  }
});
