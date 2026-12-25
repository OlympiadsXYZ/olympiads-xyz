import assert from 'node:assert/strict';
import test from 'node:test';
import { renderAnswer } from '../problems-to-site.mjs';

test('display plain solar subscripts in values, units and notes', () => {
  assert.equal(
    renderAnswer({ kind: 'numeric', value: 1.6, unit: 'M_⊙' }),
    '1.6 M<sub>⊙</sub>'
  );
  const answer = {
    kind: 'text',
    value: 'R_WR = 9.06 R_⊙, R_O = 18.82 R_⊙',
    note: '0.317 L_⊙, 1.2 M_⊙',
  };
  const saved = JSON.stringify(answer);
  assert.equal(
    renderAnswer(answer),
    'R<sub>WR</sub> = 9.06 R<sub>⊙</sub>, R<sub>O</sub> = 18.82 R<sub>⊙</sub>' +
      '\n\n  0.317 L<sub>⊙</sub>, 1.2 M<sub>⊙</sub>'
  );
  assert.equal(JSON.stringify(answer), saved);
});

test('preserve math, unrelated identifiers and formula answers', () => {
  const value = '$M_⊙$ $$R_⊙$$ $L_{\\odot}$ T_⊙ aM_⊙ M_⊙x';
  assert.equal(renderAnswer({ kind: 'text', value }), value);
  const latex = 'M = 1.2 M_{\\odot}';
  const answer = { kind: 'numeric', value: 1.2, unit: 'M_⊙', latex };
  assert.equal(renderAnswer(answer), '$' + latex + '$');
});

test('keep one unit after the last measured value in a list', () => {
  for (const [value, unit] of [
    ['v(0.0) = 0 km/s, v(0.6) = -10 km/s', 'km/s'],
    ['0 км/с, -10 км/с', 'км/с'],
    ['22 d и 203 d', 'd'],
    ['125 години; 13 050 години; 83.5 години', 'години'],
    ['600 N; 600 N; 300 N; 200 N; 300 N; 600 N', 'N'],
  ]) {
    const answer = { kind: 'text', value, unit };
    assert.equal(renderAnswer(answer), value);
    assert.equal(answer.unit, unit);
    assert.equal(answer.value, value);
  }
});

test('preserve numeric units and require an exact terminal match', () => {
  for (const value of ['10 km/s, 20', '20 км/с', '20 mkm/s', 'symbol km/s']) {
    const answer = { kind: 'text', value, unit: 'km/s' };
    assert.equal(renderAnswer(answer), value + ' km/s');
  }
  assert.equal(
    renderAnswer({ kind: 'numeric', value: 20, unit: 'km/s' }),
    '20 km/s'
  );
});
