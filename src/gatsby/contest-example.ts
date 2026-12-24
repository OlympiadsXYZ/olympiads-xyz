import { readFileSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import problemRoutes from '../../content/problem-routes.client.json';

const directive =
  /^<ContestExample problem="((?:physics|astronomy)\/[a-z0-9_-]+\/([a-z0-9_-]+))"(?: \/>|>\s*([\s\S]*?)\s*<\/ContestExample>)$/gm;

// Reuse the archive's typeset statement, diagrams and solution. Local section
// anchors and section menus belong only to the standalone problem page.
function excerpt(input: string) {
  return input
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/g, '')
    .replace(/<\/?ProblemSection\b[^>]*>/g, '')
    .replace(/^#{1,6} +(.+)$/gm, (_, title) =>
      title.startsWith('**') ? title : '**' + title + '**'
    )
    .replace(/(?:\*\*)?\[\d+(?:[,.]\d+)?\s*т\.?\](?:\*\*)?/g, '')
    .trim();
}

// Use plain attributes for labels. They originate in the archive's frontmatter.
function attr(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

// These archive titles use inline math. MDX attributes only accept plain text.
function exampleTitle(title: string) {
  const label = title
    .replace('$\\Lambda^0$', 'Λ⁰')
    .replace('$\\mathrm{He}^+$', 'He⁺')
    .replace('$\\pi^0$', 'π⁰')
    .replace('$K^{+}$', 'K⁺');
  return label.includes('$') ? label.split('. ')[0] : label;
}

export function expandContestExamples(content: string) {
  if (!content.includes('<ContestExample ')) return content;
  const expanded = content.replace(
    directive,
    (_, file: string, id: string, hint?: string) => {
      const raw = readFileSync(
        join(process.cwd(), 'solutions', file + '.mdx'),
        'utf8'
      );
      const { data, content: body } = matter(raw);
      const parts = body.split(/^## (?:Условие|Решение)\s*$/m);
      const answer = parts[2]?.match(
        /^\s*<Spoiler title="Покажи официалното решение">([\s\S]*?)<\/Spoiler>\s*(?:---|<details>)/
      );
      if (
        id !== data.id ||
        parts.length !== 3 ||
        !parts[1].trim() ||
        /<IncompleteSection|Непълно (?:решение|условие)|Непълна транскрипция/.test(
          body
        ) ||
        !answer?.[1].trim()
      ) {
        throw new Error(
          'Expected an archive problem with a complete solution in ' + file
        );
      }
      const href =
        ((problemRoutes as Record<string, string>)[id] || '/problems/' + id) +
        '/solution/';
      return [
        '<Example title="' +
          attr(exampleTitle(data.title)) +
          '" source="' +
          attr(data.source) +
          '" href="' +
          attr(href) +
          '">',
        excerpt(parts[1].split(/^## (?:Отговори|Отговор|Подсказки) *$/m)[0]),
        ...(hint ? ['<Spoiler title="Насока">', hint, '</Spoiler>'] : []),
        '<Spoiler title="Официално решение">',
        excerpt(answer[1]),
        '</Spoiler>',
        '</Example>',
      ].join('\n\n');
    }
  );
  if (expanded.includes('<ContestExample ')) {
    throw new Error(
      'Invalid ContestExample. Use a subject, paper and problem ID.'
    );
  }
  return expanded;
}
