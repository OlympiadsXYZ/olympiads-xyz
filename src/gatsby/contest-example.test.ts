import { expandContestExamples } from './contest-example';

test('uses the archive solution, hides its answer and leaves the module headings alone', () => {
  const text = expandContestExamples(
    '## Топлинен баланс\n\n<ContestExample problem="physics/nof-2013-iii-8/nof-2013-iii-8-p3" />\n\n## Задачи'
  );
  expect(text).toContain('Отопление с гореща вода');
  expect(text).toContain('НОФ 2013');
  expect(text).toContain('/solution/');
  expect(text).toContain('<Spoiler title="Официално решение">');
  expect(text.match(/^## .+$/gm)).toEqual(['## Топлинен баланс', '## Задачи']);
});

test('keeps archive figures with their solution without copying navigation anchors', () => {
  const text = expandContestExamples(
    '<ContestExample problem="physics/nof-2011-iii-8/nof-2011-iii-8-p1" />'
  );
  expect(text).toContain('<figure');
  expect(text).not.toContain('ProblemSection');
  expect(text).not.toContain('<nav');
});

test('leaves ordinary lessons intact and rejects invalid references', () => {
  expect(expandContestExamples('## Движение')).toBe('## Движение');
  expect(() =>
    expandContestExamples('<ContestExample problem="../outside" />')
  ).toThrow('Invalid ContestExample');
});

test('places the lesson-specific hint between the statement and the answer', () => {
  const text = expandContestExamples(
    '<ContestExample problem="physics/nof-2013-iii-8/nof-2013-iii-8-p3">\n\nЗапиши $Q=mc\\Delta T$.\n\n</ContestExample>'
  );
  expect(text).toContain(
    '<Spoiler title="Насока">\n\nЗапиши $Q=mc\\Delta T$.\n\n</Spoiler>'
  );
  expect(text.indexOf('Насока')).toBeLessThan(
    text.indexOf('Официално решение')
  );
});
