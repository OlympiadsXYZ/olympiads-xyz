import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

const links = {
  'igeo-2010-mmt-question-p35': 'https://svs.gsfc.nasa.gov/3658/',
  'igeo-2010-mmt-question-p39':
    'https://geomorphology.irpi.cnr.it/videos-photos/videos/maierato-landslide/at_download/file',
  'igeo-2016-mmtest-p9': 'https://www.youtube.com/watch?v=WX89TlVyMh8',
};
for (const paperId of ['igeo-2010-mmt-question', 'igeo-2016-mmtest']) {
  test(`publisher footage references for ${paperId}`, () => {
    const year = paperId.split('-')[1];
    const file = `content/problems/geography/iGeo/${year}/${paperId}.json`;
    const { paper, problems } = JSON.parse(
      fs.readFileSync(new URL(`../../${file}`, import.meta.url))
    );
    for (const problem of problems) {
      const link = links[problem.id];
      const note = resourceNoteFor(paper, problem.id);
      const mdx = problemMdx(paper, problem, { eligible: true }, file);
      for (const url of Object.values(links)) {
        assert.equal(
          mdx.split(url).length - 1,
          Number(url === link),
          problem.id
        );
      }
      if (!link) {
        assert.equal(note, null);
        continue;
      }
      assert.deepEqual(
        note.resources.map(x => x.url),
        [link]
      );
      assert.ok(
        mdx.includes('The exact competition edit and audio remain unavailable.')
      );
      assert.ok(!mdx.includes('<ProblemVideo'));
      if (problem.id.endsWith('p39')) assert.ok(mdx.includes('FLV download'));
      for (const other of [
        { ...paper, id: 'another-paper' },
        { ...paper, caveat: 'Updated source qualification.' },
        { ...paper, source: { archiveKey: 'another edition' } },
      ]) {
        assert.equal(resourceNoteFor(other, problem.id), null);
        assert.ok(
          !problemMdx(other, problem, { eligible: true }, file).includes(link)
        );
      }
    }
  });
}
