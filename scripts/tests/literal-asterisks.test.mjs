import assert from 'node:assert/strict';
import test from 'node:test';
import { printedAsterisks } from '../problems-to-site.mjs';

const exam = 'usaaao-2016-i-frst-round-exam-p1';
const mosa = n => 'mosa-2006-2015-p' + n;
const system = 'vserusiyska-2023-iv-ru23-t-p6';

test('keep USAAAO products literal across line breaks without changing digits', () => {
  const values = [
    ['4', '7.44*1022 kg and a radius of 1.74*103 km,'],
    ['5', '1.99*1030 kg.\na. 6.87*10^8\nb. 3.57*10^9'],
    ['6', '1.2*10^4\nb. 6.8*10^4'],
    ['17', '1.40*10^5 km/s\nb. 2.14*10^5 km/s'],
    ['18', '2.41*1026 W. 1 AU = 1.496*108 km.\na. 3.2*10^3 W/m^2'],
    ['19', '1.496*1011 m, and 1 pc = 3.0856*1016 m.'],
  ];
  for (const [label, raw] of values) {
    const rendered = printedAsterisks(raw, exam, label);
    assert.equal(rendered, raw.replaceAll('*', '\\*'));
    assert.equal(printedAsterisks(rendered, exam, label), rendered);
  }
});

test('preserve MOSA products before math and the printed Hubble unit', () => {
  for (const [n, raw] of [
    [25, '1.8*10$^{18}$ м и 1.2*10$^{38}$ кг'],
    [30, '1.8*10$^{18}$ м и 1.2*10$^{38}$ кг'],
    [106, '= 3*10$^{19}$ км. t = 4*10$^{17}$С = 13*10$^{9}$лет'],
  ]) {
    assert.equal(
      printedAsterisks(raw, mosa(n), 'solution'),
      raw.replaceAll('*', '\\*')
    );
  }
  const tail = ' радиан, или 7*10$^{20}$ м.\n\nили 2*10$^{10}$ масс Солнца.';
  assert.equal(
    printedAsterisks(
      '65 км/с*Мпк, или 2.9*10$^{-4}$' + tail,
      mosa(32),
      'solution'
    ),
    '65 км/с\\*Мпк, или 2.9\\*10$^{-4}$' + tail
  );
});

test('restore only the two references to the starred system in item 2', () => {
  const label = '$$\nq=0\\qquad (*)\n$$\n\n';
  const refs =
    '**2.** Если $q_1=q_2=q$, то задача упрощается, и из первого уравнения в (*) находим, что $p=p_0=\\mathrm{const}$. Из второго уравнения в (*) получим $2q\\Delta t=5p_0\\Delta V$.';
  const next = '\n\n**3.** Перепишем уравнения (*), изменив знак у $q_2$.';
  const rendered = printedAsterisks(label + refs + next, system, 'solution');
  assert.equal(rendered, label + refs.replaceAll('(*)', '$(*)$') + next);
  assert.equal(printedAsterisks(rendered, system, 'solution'), rendered);
});

test('leave deliberate Markdown, code, math, escaped stars and other fields alone', () => {
  const literals = [
    '**1** *text* 1*10^4*5 1.99\\*1030 kg.',
    '$a = 1.99*1030 kg$ and `1.99*1030 kg`',
    '$$\nM = 1.99*1030 kg\n$$',
    '~~~\n1.99*1030 kg\n~~~',
  ].join('\n\n');
  assert.equal(printedAsterisks(literals, exam, '5'), literals);
  const prose = '1.99*1030 kg and 1.2*10$^{38}$ кг';
  for (const [id, field] of [
    [exam, '8'],
    [exam, 'solution'],
    [mosa(25), '5'],
    [mosa(161), 'solution'],
    ['other-p1', '5'],
  ]) {
    assert.equal(printedAsterisks(prose, id, field), prose);
  }
});
