import { test as nodeTest } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { jsonText, sha256, readPapers } from '../lib/problem-data.mjs';
import { loadTsModule, loadTreeModule } from '../lib/load-tree.mjs';
import { validateProblemGrades, problemGrade } from '../lib/problem-grades.mjs';

const repo = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);
const record = {
  contentHash: 'a'.repeat(64),
  data: {
    paper: { id: 'mixed', grade: null, source: { archiveKey: 'mixed.pdf' } },
    problems: [
      { id: 'mixed-p1', title: '9-1 A' },
      { id: 'mixed-p2', title: '10-1 B' },
    ],
  },
};
const config = () => ({
  version: 1,
  papers: {
    mixed: {
      contentHash: record.contentHash,
      sourceArchiveKey: 'mixed.pdf',
      problems: { 'mixed-p1': { grade: '9', title: '9-1 A' } },
    },
  },
});

nodeTest(
  'explicit child grade leaves mixed papers and unassigned siblings unchanged',
  () => {
    const grades = validateProblemGrades(config(), [record]);
    const { paper, problems } = record.data;
    assert.equal(problemGrade(paper, problems[0], grades), '9');
    assert.equal(problemGrade(paper, problems[1], grades), null);
    assert.equal(
      problemGrade({ ...paper, id: 'other' }, problems[0], grades),
      null
    );
    assert.equal(
      problemGrade(
        { ...paper, id: 'graded', grade: '11' },
        problems[0],
        grades
      ),
      '11'
    );
    assert.equal(paper.grade, null);
  }
);

nodeTest(
  'grade evidence rejects changed owners, bytes, headings, sources and malformed ranges',
  () => {
    for (const mutate of [
      c => {
        c.version = 2;
      },
      c => {
        c.papers.mixed.contentHash = 'b'.repeat(64);
      },
      c => {
        c.papers.mixed.sourceArchiveKey = 'other.pdf';
      },
      c => {
        c.papers.mixed.problems['other-p1'] =
          c.papers.mixed.problems['mixed-p1'];
      },
      c => {
        c.papers.mixed.problems['mixed-p1'].title = '1.1 section';
      },
      c => {
        c.papers.mixed.problems['mixed-p1'].grade = '12-9';
      },
      c => {
        c.papers.mixed.problems['mixed-p1'].grade = '13';
      },
      c => {
        c.papers.mixed.problems['mixed-p1'].grade = '8–9';
      },
      c => {
        c.papers.mixed.problems['mixed-p1'].grade = '9';
        c.papers.mixed.problems['mixed-p1'].difficulty = 3;
      },
    ]) {
      const candidate = config();
      mutate(candidate);
      assert.throws(
        () => validateProblemGrades(candidate, [record]),
        /problem-grades:/
      );
    }
    const graded = structuredClone(record);
    graded.data.paper.grade = '9';
    assert.throws(
      () => validateProblemGrades(config(), [graded]),
      /mixed paper/
    );
  }
);

nodeTest(
  'published child-grade evidence is exact; decimal section headings stay unassigned',
  () => {
    const overlay = JSON.parse(
      fs.readFileSync(path.join(repo, 'content/problem-grades.json'), 'utf8')
    );
    const records = readPapers(repo);
    const grades = validateProblemGrades(overlay, records);
    assert.equal(grades.size, 80);
    assert.equal(Object.keys(overlay.papers).length, 8);
    let excluded = 0;
    for (const record of records) {
      if (
        ['ipho-2013-experiment-exp2', 'x-ens-2025-pc-ulm'].includes(
          record.data.paper.id
        )
      ) {
        for (const problem of record.data.problems) {
          assert.equal(grades.has(problem.id), false);
          excluded++;
        }
      }
    }
    assert.equal(excluded, 15);
  }
);

nodeTest(
  'generator carries only reviewed child cohorts to page headings, cards and search',
  t => {
    fs.mkdirSync(path.join(repo, 'tmp'), { recursive: true });
    const root = fs.mkdtempSync(path.join(repo, 'tmp/problem-grades-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const write = (file, value) => {
      const target = path.join(root, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, jsonText(value));
    };
    const data = {
      paper: {
        id: 'mixed',
        subject: 'physics',
        competition: 'BelPhO',
        year: 2012,
        round: 'theory',
        roundType: 'theory',
        lang: 'ru',
        grade: null,
        title: 'Mixed exam',
        source: { archiveKey: 'mixed.pdf' },
        status: 'draft',
      },
      problems: [
        {
          id: 'mixed-p1',
          number: 1,
          title: '9-1 A',
          statement: 'First',
          difficulty: 'Hard',
          topics: ['kinematics'],
        },
        {
          id: 'mixed-p2',
          number: 2,
          title: '10-1 B',
          statement: 'Second',
          difficulty: 'Easy',
        },
        { id: 'mixed-p3', number: 3, title: '2.1 Section', statement: 'Third' },
      ],
    };
    const ordinary = {
      paper: { ...data.paper, id: 'ordinary', grade: '11' },
      problems: [
        { id: 'ordinary-p1', number: 1, title: 'Normal', statement: 'Normal' },
      ],
    };
    const papers = [data, ordinary];
    const ledger = { version: 1, papers: {} };
    for (const paper of papers) {
      write(`content/problems/physics/${paper.paper.id}.json`, paper);
      ledger.papers[paper.paper.id] = {
        kind: 'legacy',
        contentHash: sha256(jsonText(paper)),
        sourceCommit: 'a'.repeat(40),
        recordedAt: '2026-12-04T00:00:00.000Z',
      };
    }
    write('content/problem-publication.json', ledger);
    write('content/problem-topics.json', {
      topics: [{ id: 'kinematics', label: 'Кинематика', aliases: [] }],
    });
    write('content/round-labels.json', {
      rounds: { BelPhO: { 'theory|theory': 'Теория' } },
    });
    write('content/question-numbers.json', {
      problems: { 'mixed-p1': '9-1', 'mixed-p2': '10-1' },
    });
    const generate = () => {
      const run = spawnSync(
        process.execPath,
        [path.join(repo, 'scripts/problems-to-site.mjs'), '--root', root],
        { encoding: 'utf8' }
      );
      assert.equal(run.status, 0, run.stderr || run.stdout);
      return JSON.parse(
        fs.readFileSync(path.join(root, 'content/extraProblems.json'), 'utf8')
      ).EXTRA_PROBLEMS;
    };
    const before = generate();
    write('content/problem-grades.json', {
      version: 1,
      papers: {
        mixed: {
          contentHash: sha256(jsonText(data)),
          sourceArchiveKey: 'mixed.pdf',
          problems: {
            'mixed-p1': { grade: '9', title: data.problems[0].title },
            'mixed-p2': { grade: '10-11', title: data.problems[1].title },
          },
        },
      },
    });
    const after = generate();
    const search = loadTsModule(
      path.join(repo, 'src/components/ProblemsPage/problemSearch.ts'),
      repo
    );
    for (const [id, label] of [
      ['mixed-p1', '9. клас'],
      ['mixed-p2', '10–11 клас'],
    ]) {
      const old = before.find(row => row.uniqueId === id),
        next = after.find(row => row.uniqueId === id);
      assert.equal(next.source, old.source + ', ' + label);
      assert.deepEqual(next.tags, [
        ...old.tags.filter(tag => tag !== 'theory'),
        label,
        'theory',
      ]);
      assert.deepEqual({ ...next, source: old.source, tags: old.tags }, old);
      const mdx = fs.readFileSync(
        path.join(root, `solutions/physics/mixed/${id}.mdx`),
        'utf8'
      );
      assert.ok(mdx.includes(`source: 'BelPhO 2012, Теория, ${label}'`));
      assert.ok(
        search.matchesAllTokens(
          search.problemSearchText(next),
          search.searchTokens(label)
        )
      );
    }
    assert.deepEqual(
      after.find(row => row.uniqueId === 'mixed-p3'),
      before.find(row => row.uniqueId === 'mixed-p3')
    );
    assert.deepEqual(
      after.find(row => row.uniqueId === 'ordinary-p1'),
      before.find(row => row.uniqueId === 'ordinary-p1')
    );
    assert.ok(
      after
        .find(row => row.uniqueId === 'ordinary-p1')
        .tags.includes('11. клас')
    );
    const tree = loadTreeModule(repo);
    assert.equal(
      tree.paperLabel(data.paper, {
        rounds: { BelPhO: { 'theory|theory': 'Теория' } },
      }),
      'Теория'
    );
    assert.equal(data.paper.grade, null);
  }
);
