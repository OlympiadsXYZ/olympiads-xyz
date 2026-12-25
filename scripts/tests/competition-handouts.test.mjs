import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

const booklet = 'WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf';
const sheets = ['data1.pdf', 'data2.pdf'];
const cases = [
  [
    'content/problems/geography/iGeo/2016/igeo-2016-theory-written-response-test-question-and-answer-book.json',
    [[booklet], [], [booklet], [booklet], [booklet], [booklet]],
  ],
  [
    'content/problems/astronomy/APAO/2014/apao-2014-practical-pract.json',
    [['practdata1.pdf'], ['practdata1.pdf', 'practdata2.pdf']],
  ],
  [
    'content/problems/astronomy/APAO/2014/apao-2014-theory-alpha.json',
    [sheets, sheets, sheets, sheets, sheets, sheets],
  ],
  [
    'content/problems/astronomy/IOAA/2025/ioaa-2025-observational-nabl-maps.json',
    [
      ['Map-OM01.pdf'],
      ['Map-OM02.pdf'],
      ['Observation-SkyMap-Summary-Answersheet.pdf'],
    ],
  ],
  [
    'content/problems/astronomy/IOAA/2025/ioaa-2025-team-group-questions.json',
    [['Group-Write-Up.pdf', 'Group-Summary-Answersheet.pdf']],
  ],
  ['content/problems/physics/IPhO/1999/ipho-1999-theory-3.json', [['1.pdf']]],
];
for (const [file, expected] of cases) {
  test('Handouts for ' + file, () => {
    const { paper, problems } = JSON.parse(
      fs.readFileSync(new URL('../../' + file, import.meta.url))
    );
    assert.equal(problems.length, expected.length);
    for (const [i, problem] of problems.entries()) {
      const note = resourceNoteFor(paper, problem.id);
      const links = note?.resources ?? [];
      assert.deepEqual(
        links.map(r => r.archiveKey.split('/').pop()),
        expected[i]
      );
      assert.equal(
        resourceNoteFor(
          { ...paper, source: { archiveKey: 'another edition' } },
          problem.id
        ),
        null
      );
      assert.equal(
        resourceNoteFor({ ...paper, caveat: 'new qualification' }, problem.id),
        null
      );
      if (paper.caveat) assert.equal(note?.remainingNote, paper.caveat);
      const mdx = problemMdx(paper, problem, { eligible: true }, file);
      const lead = mdx.split('## Условие')[0];
      assert.equal(lead.includes('**Материал'), links.length > 0);
      for (const { archiveKey, label } of links) {
        const suffix = archiveKey
          .split('/')
          .slice(1)
          .map(encodeURIComponent)
          .join('/');
        const link =
          '[' +
          label +
          '](https://www.olympiads.xyz/archive/' +
          paper.subject +
          '/' +
          suffix +
          ')';
        assert.ok(lead.includes(link), problem.id);
        assert.equal(mdx.split(link).length, 2);
      }
    }
  });
}
