import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { resourceNoteFor } from '../lib/paper-resources.mjs';
import { problemMdx } from '../problems-to-site.mjs';

test('the 2014 IOAA chart task links its reference table and identifies the missing maps', () => {
  const file =
    'content/problems/astronomy/IOAA/2014/ioaa-2014-observational-nabl-skychart.json';
  const { paper, problems } = JSON.parse(
    fs.readFileSync(new URL(`../../${file}`, import.meta.url))
  );
  const table =
    'https://web.archive.org/web/20140817021037id_/http://www.ioaa2014.ro/wp-content/uploads/2014/08/Table-1.pdf';
  const label = 'Table 1 – Constellation abbreviations (IOAA 2014)';
  assert.deepEqual(resourceNoteFor(paper).resources, [{ label, url: table }]);
  assert.equal(
    resourceNoteFor({ ...paper, caveat: 'A revised caveat.' }),
    null
  );
  assert.deepEqual(
    problems.map(p => p.id),
    ['ioaa-2014-observational-nabl-skychart-p1']
  );
  const rendered = problemMdx(paper, problems[0], { eligible: true }, file);
  assert.ok(rendered.includes(`[${label}](${table})`));
  assert.match(rendered, /uncropped example of how to mark the sky map/);
  assert.match(rendered, /separate examination map remains unavailable/);
  assert.match(rendered, /Completed marked maps remain unavailable/);
  assert.doesNotMatch(rendered, /referenced Table 1 are absent/);
});
