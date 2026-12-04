import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { problemInfo, problemMdx } from '../problems-to-site.mjs';
import { resourceNoteFor } from '../lib/paper-resources.mjs';

const counts = {
  'igeo-2006-mmtquestions-doc': 1,
  'igeo-2006-theory-questions-doc': 5,
  'igeo-2008-theory-assignments': 3,
  'igeo-2010-theory-wrt-question': 1,
  'igeo-2012-theory-wrtqanda': 1,
  'igeo-2016-experiment-fw2test': 1,
  'igeo-2017-experiment-fieldwork-2': 1,
  'igeo-2018-theory-wrt-question': 1,
  'igeo-2019-theory-wrt-qa-booklet': 1,
  'igeo-2021-experiment-fwe-i-tasks': 2,
};
for (const [id, count] of Object.entries(counts)) {
  test(`published iGeo resource links for ${id}`, () => {
    const year = id.split('-')[1];
    const file = `content/problems/geography/iGeo/${year}/${id}.json`;
    const { paper, problems } = JSON.parse(
      fs.readFileSync(new URL(`../../${file}`, import.meta.url))
    );
    const note = resourceNoteFor(paper);
    assert.equal(note.resources.length, count);
    assert.equal(
      resourceNoteFor({ ...paper, caveat: 'Updated source note' }),
      null
    );
    assert.equal(
      resourceNoteFor({ ...paper, source: { archiveKey: 'another edition' } }),
      null
    );
    for (const problem of problems) {
      const mdx = problemMdx(paper, problem, { eligible: true }, file);
      const resources = mdx
        .split('**Материали към темата**\n\n')[1]
        ?.split('\n\n')[0];
      assert.ok(resources, problem.id);
      assert.equal(resources.split('\n').length, count);
      assert.doesNotMatch(resources, /r2\.dev|undefined/);
      assert.ok(!mdx.includes(paper.caveat));
      if (id === 'igeo-2006-mmtquestions-doc') {
        assert.ok(mdx.includes('For question 30 it shows a still image.'));
        assert.ok(mdx.includes('The 20-second movie is unavailable.'));
        assert.ok(
          resources.includes('/geography/iGeo/2006/MMT/2006MMTpictures.pdf)')
        );
      }
      if (year === '2021') assert.ok(mdx.includes('Part I marking scheme'));
      for (const entry of note.resources) {
        const href =
          entry.url ??
          'https://www.olympiads.xyz/archive/geography/' +
            entry.archiveKey
              .split('/')
              .slice(1)
              .map(encodeURIComponent)
              .join('/');
        assert.ok(resources.includes(`[${entry.label}](${href})`), entry.label);
      }
      if (problem.id === 'igeo-2010-theory-wrt-question-p6') {
        assert.ok(
          mdx.includes('1925: T = 1.19; 1938: T = 3.10; 1944: T = 15.50')
        );
        assert.ok(mdx.includes('Values as printed in the marking scheme.'));
        assert.ok(
          !mdx.includes('the Source 1 discharge table is not in the archive')
        );
        const alternate = {
          ...problem,
          answer: {
            ...problem.answer,
            note: 'A revised source qualification.',
          },
        };
        assert.ok(
          problemMdx(paper, alternate, { eligible: true }, file).includes(
            alternate.answer.note
          )
        );
      }
      if (year === '2016') {
        assert.ok(mdx.includes('sketch map'));
        assert.ok(!mdx.includes('2016FW1marking.pdf'));
        assert.ok(
          !JSON.stringify(problemInfo(paper, problem)).includes(
            '2016FW1marking.pdf'
          )
        );
        assert.equal(
          paper.solutionSource.archiveKey,
          'География/iGeo/2016/FWE/2016FW1marking.pdf'
        );
      }
    }
  });
}
