import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { publicationState, readJson, sha256 } from './problem-data.mjs';

// Pins all 21 reviewed paragraphs and their exact destinations, including
// repeated bullet labels. Only change this digest after reviewing the diff.
const APPROVED =
  '1cc1c036e13834cc4f4a8f779b15cd3d98e829829791618eaab2e55faf31d24c';
const FILE = 'content/problem-editorial-notes.json';

export function readEditorialNotes(root, records, ledger, retiredProblemIds) {
  const config = readJson(path.join(root, FILE));
  // Isolated --root fixtures can omit this collection.
  const repo = fileURLToPath(new URL('../../', import.meta.url));
  if (config === undefined && path.resolve(root) !== path.resolve(repo))
    return new Map();
  return bindEditorialNotes(config, records, ledger, retiredProblemIds);
}

export function bindEditorialNotes(config, records, ledger, retiredProblemIds) {
  if (!config || sha256(JSON.stringify(config)) !== APPROVED)
    throw new Error('Missing or unreviewed editorial notes in ' + FILE);

  const files = new Map(
    records.map(r => [r.relativePath.split(path.sep).join('/'), r])
  );
  const notes = new Map();
  for (const { file, problemId, sourceHash, parts } of config.pages) {
    const record = files.get(file);
    if (
      !record ||
      publicationState(record, ledger).quality !== 'reviewed' ||
      retiredProblemIds.has(problemId)
    ) {
      throw new Error('Unpublished editorial note target ' + problemId);
    }
    const { paper, problems } = record.data;
    const problem = problems.find(p => p.id === problemId);
    // publicationState pins the whole paper to the current receipt. Bind
    // this note to the source documents, common instructions and complete
    // problem, so repairs to unrelated problems need no editorial changes.
    const { transcription, ...header } = paper;
    const sources = transcription?.sourceSha256;
    if (
      !problem ||
      !isDeepStrictEqual(
        sources,
        ledger.papers[paper.id].review.sourceHashes
      ) ||
      sha256(JSON.stringify([header, sources, problem])) !== sourceHash
    ) {
      throw new Error('Stale editorial notes for ' + problemId);
    }
    const prefix =
      paper.lang === 'en'
        ? '**Editor’s note.** '
        : '**Бележка на редактора.** ';
    for (const note of parts) {
      const owner =
        note.section == null ? problem : problem.sections?.[note.section];
      const part = owner?.parts?.[note.part];
      if (
        !part ||
        part.label !== note.label ||
        notes.has(part) ||
        !note.paragraph.startsWith(prefix)
      ) {
        throw new Error('Invalid editorial note ' + note.id);
      }
      // Use object identity. No synthetic answer, even on an answerless part.
      notes.set(part, note.paragraph);
    }
  }
  return notes;
}
