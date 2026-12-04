// Source-backed child cohorts for mixed papers. Paper JSON and its receipt stay
// unchanged; there is deliberately no inference from numeric title prefixes.
import fs from 'node:fs';
import path from 'node:path';

const object = value =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const fail = message => {
  throw new Error('problem-grades: ' + message);
};
function fields(value, expected, label) {
  if (
    !object(value) ||
    Object.keys(value).some(key => !expected.includes(key)) ||
    expected.some(key => !(key in value))
  ) {
    fail('invalid ' + label + ' fields');
  }
}

/** Validate source evidence against exact canonical bytes and child ownership. */
export function validateProblemGrades(config, records) {
  fields(config, ['version', 'papers'], 'config');
  if (config.version !== 1 || !object(config.papers)) {
    fail('expected version 1 and papers map');
  }
  const owners = new Map(records.map(record => [record.data.paper.id, record]));
  const result = new Map();
  for (const [paperId, entry] of Object.entries(config.papers)) {
    fields(entry, ['contentHash', 'sourceArchiveKey', 'problems'], paperId);
    const record = owners.get(paperId);
    if (!record || entry.contentHash !== record.contentHash) {
      fail('unknown or stale paper ' + paperId);
    }
    const { paper, problems } = record.data;
    if (paper.grade) {
      fail(
        'child overlay requires a mixed paper without a paper grade: ' + paperId
      );
    }
    if (entry.sourceArchiveKey !== paper.source?.archiveKey) {
      fail('wrong source for ' + paperId);
    }
    if (!object(entry.problems) || !Object.keys(entry.problems).length) {
      fail('empty problems map for ' + paperId);
    }
    const children = new Map(problems.map(problem => [problem.id, problem]));
    for (const [id, evidence] of Object.entries(entry.problems)) {
      fields(evidence, ['grade', 'title'], id);
      const problem = children.get(id);
      if (!problem || result.has(id)) fail('unknown or duplicate child ' + id);
      if (evidence.title !== problem.title) fail('stale heading for ' + id);
      // Only explicitly reviewed numeric school cohorts, including ranges.
      if (
        typeof evidence.grade !== 'string' ||
        !/^(?:[1-9]|1[0-2])(?:-(?:[1-9]|1[0-2]))?$/.test(evidence.grade)
      ) {
        fail('invalid grade for ' + id);
      }
      const [lower, upper = lower] = evidence.grade.split('-').map(Number);
      if (lower > upper) fail('reversed grade range for ' + id);
      result.set(id, { paperId, grade: evidence.grade });
    }
  }
  return result;
}

export function readProblemGrades(root, records) {
  const file = path.join(root, 'content/problem-grades.json');
  return fs.existsSync(file)
    ? validateProblemGrades(JSON.parse(fs.readFileSync(file, 'utf8')), records)
    : new Map();
}

/** A child cohort changes only that child's presentation; paper labels stay mixed. */
export function problemGrade(paper, problem, grades = new Map()) {
  const child = grades.get(problem?.id);
  return child?.paperId === paper.id ? child.grade : paper.grade;
}
