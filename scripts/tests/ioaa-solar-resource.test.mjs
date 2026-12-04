import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

test('the 2021 IOAA solar problem links the official exam instructions and identifies the outstanding images', () => {
  const file =
    'content/problems/astronomy/IOAA/2021/ioaa-2021-observational-nabl-solar-physics.json';
  const { paper, problems } = JSON.parse(
    fs.readFileSync(new URL(`../../${file}`, import.meta.url))
  );
  const instructions =
    'https://cdn.ioaastrophysics.org/assets/IOAA%20problems/14th%20IOAA%202021/Oservational%20Exam%20Solar%20Physics%20Instructions%202021%20IOAA.pdf';
  const label =
    'Solar observation exam instructions and reference tables (IOAA)';
  assert.deepEqual(resourceNoteFor(paper).resources, [
    { label, url: instructions },
  ]);
  assert.equal(
    resourceNoteFor({ ...paper, caveat: 'A revised source qualification.' }),
    null
  );
  assert.equal(
    resourceNoteFor({ ...paper, source: { archiveKey: 'a different paper' } }),
    null
  );
  const mdx = problemMdx(paper, problems[0], { eligible: true }, file);
  assert.ok(mdx.includes(`[${label}](${instructions})`));
  assert.match(mdx, /separate emergency image set remains unavailable/);
  assert.match(mdx, /conflicting weights for sections 1\.2 and 1\.3/);
  assert.match(mdx, /external Helioviewer data service/);
  assert.doesNotMatch(mdx, /no separate solar-round general-instructions file/);
});
