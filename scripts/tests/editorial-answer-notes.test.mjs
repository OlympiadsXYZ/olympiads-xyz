import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { problemMdx } from '../problems-to-site.mjs';
import {
  bindEditorialNotes,
  readEditorialNotes,
} from '../lib/editorial-answer-notes.mjs';
import { publicationState, readJson, sha256 } from '../lib/problem-data.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const config = readJson(
  path.join(root, 'content/problem-editorial-notes.json')
);

// Exercise just the affected papers and their checked-in receipts.
function fixture() {
  const papers = {};
  const records = [...new Set(config.pages.map(p => p.file))].map(
    relativePath => {
      assert.match(relativePath, /^content\/problems\/[a-zA-Z0-9/-]+\.json$/);
      const bytes = fs.readFileSync(path.join(root, relativePath));
      const data = JSON.parse(bytes);
      const { id } = data.paper;
      const review = readJson(
        path.join(root, 'content/problem-receipts', id + '.json')
      );
      papers[id] = {
        kind: 'reviewed',
        contentHash: review.contentHash,
        review,
      };
      return { data, relativePath, contentHash: sha256(bytes) };
    }
  );
  return { records, ledger: { papers } };
}

test('editorial paragraphs only extend their own answer items', () => {
  const { records, ledger } = fixture();
  const saved = JSON.stringify(records);
  const editorialNotes = readEditorialNotes(root, records, ledger, new Set());
  assert.equal(editorialNotes.size, 21);
  const counts = { bg: 0, en: 0, noteOnly: 0, pages: 0 };
  const block =
    /## Отговори\n\n<Spoiler title="Покажи отговорите">\n\n([\s\S]*?)\n\n<\/Spoiler>\n\n/;
  for (const record of records) {
    const { paper, problems } = record.data;
    const state = publicationState(record, ledger);
    for (const problem of problems) {
      const render = opts =>
        problemMdx(paper, problem, state, record.relativePath, opts);
      const original = render({});
      let shown = render({ editorialNotes });
      const entry = config.pages.find(e => e.problemId === problem.id);
      if (entry) {
        counts.pages++;
        const items = shown.match(block)[1].split(/^- /m).slice(1);
        for (const n of entry.parts) {
          const owner =
            n.section == null ? problem : problem.sections[n.section];
          const target = owner.parts[n.part];
          const span = `<span lang="${paper.lang}">${n.paragraph}</span>`;
          assert.equal(editorialNotes.get(target), n.paragraph);
          assert.equal(shown.split(span).length, 2, n.id);
          assert(items.some(item => item.includes(span)));
          if (n.label === '•') assert(items[1].includes(span));
          if (target.answer) shown = shown.replace('\n\n  ' + span, '');
          else {
            assert(!block.test(original));
            assert(!Object.hasOwn(target, 'answer'));
            assert(
              items.some(item =>
                item.trimEnd().endsWith(n.label + '** ' + span)
              )
            );
            counts.noteOnly++;
          }
          counts[paper.lang]++;
        }
        if (!block.test(original)) shown = shown.replace(block, '');
      }
      assert.equal(shown, original, problem.id);
    }
  }
  assert.deepEqual(counts, { bg: 18, en: 3, noteOnly: 4, pages: 15 });
  assert.equal(JSON.stringify(records), saved);
});

test('reject changed text, targets, missing data and retired problems', () => {
  const { records, ledger } = fixture();
  const bind = (input, retired = new Set()) =>
    bindEditorialNotes(input, records, ledger, retired);
  assert.throws(() => bind(undefined), /unreviewed/);
  const changed = structuredClone(config);
  changed.pages[0].parts[0].paragraph += ' Changed.';
  assert.throws(() => bind(changed), /unreviewed/);
  const repeated = structuredClone(config);
  repeated.pages.find(
    p => p.problemId === 'nao-2011-iii-11-12-p2'
  ).parts[0].part = 0;
  assert.throws(() => bind(repeated), /unreviewed/);
  assert.throws(
    () => bind(config, new Set([config.pages[0].problemId])),
    /Unpublished/
  );
  records.shift();
  assert.throws(() => bind(config), /Unpublished/);
});

test('reject paper, source, answer and solution drift, even after reapproval', () => {
  const { records, ledger } = fixture();
  const bind = () => bindEditorialNotes(config, records, ledger, new Set());
  const first = records[0];
  const { paper, problems } = first.data;
  const entry = ledger.papers[paper.id];
  first.contentHash = '0'.repeat(64);
  assert.throws(bind, /Unpublished/);
  entry.contentHash = entry.review.contentHash = first.contentHash;
  entry.review.sourceHashes.solutions = '1'.repeat(64);
  assert.throws(bind, /Stale/);
  entry.review.sourceHashes.solutions =
    paper.transcription.sourceSha256.solutions;
  const part = problems[0].sections[1].parts[1];
  part.answer.value *= 2;
  assert.throws(bind, /Stale/);
  part.answer.value /= 2;
  problems[0].solution.sections[7].statement += '.';
  assert.throws(bind, /Stale/);
});
