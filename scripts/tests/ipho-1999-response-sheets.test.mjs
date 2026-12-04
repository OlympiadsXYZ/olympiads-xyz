import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

const file = 'content/problems/physics/IPhO/1999/ipho-1999-experiment-exp.json';
const { paper, problems } = JSON.parse(
  fs.readFileSync(new URL('../../' + file, import.meta.url), 'utf8')
);

test('Padua experiment links retain the original caveat and identify each form edition', () => {
  const { remainingNote } = resourceNoteFor(paper);
  assert.equal(remainingNote, paper.caveat);
  const mdx = problemMdx(paper, problems[0], { eligible: true }, file);
  const links = mdx.split('**Материали към темата**\n\n')[1].split('\n\n')[0];
  assert.deepEqual(links.split('\n'), [
    '- [Бланки за отговор на португалски (PDF, стр. 8–11)](https://olimpiadas.spf.pt/docs/1999/pratica_ipho.pdf#page=8)',
    '- [Бланки за отговор на италиански (SPESTU_I.rtf в ZIP)](https://www.olifis.it/problemi/xxxipho2.zip)',
  ]);
  assert.ok(
    mdx.includes('Четирите бланки липсват в двете английски архивни копия.')
  );
  assert.ok(mdx.includes('SPESTU_I.Italian-official-derived.pdf'));
  assert.equal(resourceNoteFor({ ...paper, id: 'different-paper' }), null);
  assert.equal(
    resourceNoteFor({ ...paper, caveat: 'Updated source note' }),
    null
  );
  assert.equal(
    resourceNoteFor({ ...paper, source: { archiveKey: 'different edition' } }),
    null
  );
});
