import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { controlledTopics } from '../lib/problem-data.mjs';
import { problemInfo } from '../problems-to-site.mjs';

const taxonomy = JSON.parse(
  fs.readFileSync(
    new URL('../../content/problem-topics.json', import.meta.url),
    'utf8'
  )
);
const examples = [
  ['Квантова физика', 'modern-physics'],
  ['Вълнова оптика', 'optics'],
  ['astronomy/moon-phases', 'astronomy/solar-system'],
  ['astronomy/moon-phase', 'astronomy/solar-system'],
  ['astronomy/lunar-phases', 'astronomy/solar-system'],
  ['astronomy/earth-rotation', 'astronomy/sky'],
  ['astronomy/stellar-magnitudes', 'astronomy/stars'],
  ['physics/mechanics/momentum-collisions', 'mechanics/momentum'],
  ['mechanics/momentum-collisions', 'mechanics/momentum'],
  ['mechanics/momentum-conservation', 'mechanics/momentum'],
  ['astronomy/time-and-calendar', 'astronomy/time'],
  ['astronomy/space-flight', 'astronomy/orbits'],
  ['mechanics/uniformly-accelerated-motion', 'mechanics/kinematics'],
];

test('reviewed lexical spellings recover only existing categories, with trim/case normalization', () => {
  for (const [raw, expected] of examples) {
    assert.deepEqual(controlledTopics([raw], taxonomy), [expected], raw);
    assert.deepEqual(
      controlledTopics(['  ' + raw.toUpperCase() + '  '], taxonomy),
      [expected],
      raw
    );
  }
  assert.deepEqual(
    controlledTopics(['Вълнова оптика', 'wave-optics', 'Оптика'], taxonomy),
    ['optics']
  );
});

test('exact variants never grant descendant, prose or additional subject-prefix matches', () => {
  for (const [raw] of examples) {
    for (const unknown of [
      raw + '/unknown',
      'about ' + raw,
      'physics/' + raw,
      'astronomy/' + raw,
    ]) {
      if (examples.some(([reviewed]) => reviewed === unknown)) continue;
      assert.deepEqual(controlledTopics([unknown], taxonomy), [], unknown);
    }
  }
  assert.deepEqual(
    controlledTopics(
      [
        'Механика',
        'Електромагнетизъм',
        'astronomy',
        'astronomy/general',
        'astronomy/star-clusters',
        'experiment/data-analysis',
        'mathematics/geometry',
        'informatics/algorithms',
        'mechanics/fluid-dynamics',
      ],
      taxonomy
    ),
    []
  );
});

test('exact spelling ambiguity is rejected and established key/prefix rules win', () => {
  const entries = {
    topics: [
      {
        id: 'first',
        label: 'First',
        aliases: ['legacy'],
        exactAliases: ['shared', 'legacy/child', 'unique'],
      },
      {
        id: 'second',
        label: 'Second',
        aliases: ['legacy/child'],
        exactAliases: [' SHARED '],
      },
      { id: 'third', label: 'UNIQUE', aliases: [] },
    ],
  };
  assert.deepEqual(controlledTopics(['shared', 'unique'], entries), []);
  assert.deepEqual(
    controlledTopics(['legacy/child/deeper', 'legacy/child'], entries),
    ['second']
  );
  assert.deepEqual(controlledTopics(['legacy/other'], entries), ['first']);
  assert.deepEqual(controlledTopics(['Second'], entries), ['second']);
  assert.deepEqual(
    controlledTopics(['p', 'undefined', ''], {
      topics: [
        {
          id: 'malformed',
          label: null,
          aliases: [],
          exactAliases: 'placeholder',
        },
        {
          id: 'nonstrings',
          label: '',
          aliases: [],
          exactAliases: [null, false, 42, ' '],
        },
      ],
    }),
    []
  );
});

test('generated cards expose recovered labels while retaining raw metadata, grades and difficulty', () => {
  const paper = {
    id: 'exact-alias-fixture',
    subject: 'physics',
    competition: 'NOF',
    year: 2020,
    grade: '11',
    roundType: 'theory',
    source: { archiveKey: 'fixture.pdf' },
  };
  const problem = {
    id: 'exact-alias-fixture-p1',
    number: 1,
    title: 'Fixture',
    statement: 'Synthetic.',
    difficulty: 'Hard',
    topics: ['Квантова физика', 'Вълнова оптика', 'Механика'],
  };
  const before = JSON.stringify({ paper, problem });
  const card = problemInfo(paper, problem);
  assert.deepEqual(card.tags, [
    'Атомна и ядрена физика',
    'Оптика',
    '11. клас',
    'theory',
  ]);
  assert.equal(card.difficulty, 'Hard');
  assert.equal(
    card.url,
    'https://www.olympiads.xyz/archive/physics/fixture.pdf'
  );
  assert.equal(JSON.stringify({ paper, problem }), before);
});
