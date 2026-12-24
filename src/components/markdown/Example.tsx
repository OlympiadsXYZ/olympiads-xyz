import * as React from 'react';

import ideaPages from '../../../content/zhou-ideas.json';

type Note = { title: string; children: React.ReactNode };

function ideaSource(ref?: string) {
  const match = ref?.match(/^([A-Za-z0-9]+)\.([1-9]\d*)$/);
  if (!match) return;
  const [, handout, number] = match;
  const page =
    ideaPages[handout as keyof typeof ideaPages]?.[Number(number) - 1];
  if (!Number.isInteger(page)) return;
  return {
    id: 'idea-' + handout.toLowerCase() + '-' + number,
    label: `Kevin Zhou · ${handout} · Идея ${number} · стр. ${page} (PDF)`,
    href: `https://knzhou.github.io/handouts/${handout}.pdf#page=${page}`,
  };
}

export function Idea({ title, children, zhou }: Note & { zhou?: string }) {
  const source = ideaSource(zhou);
  return (
    <aside
      id={source?.id}
      aria-label={title}
      className="my-6 min-w-0 scroll-mt-24 rounded-lg border border-blue-200 border-l-4 border-l-blue-500 bg-blue-50 px-4 py-4 sm:px-5 dark:border-blue-900 dark:border-l-blue-400 dark:bg-blue-950/40"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="font-semibold leading-snug text-blue-900 dark:text-blue-200">
          <span className="mr-3 text-xs uppercase tracking-wider text-blue-700 dark:text-blue-300">
            Идея
          </span>
          {title}
        </div>
        {source && (
          <a
            href={source.href}
            title={source.label}
            aria-label={source.label}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-xs hover:underline"
          >
            Zhou · {zhou} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div className="mt-2 overflow-x-auto no-y-margin">{children}</div>
    </aside>
  );
}

export function Example({
  title,
  children,
  href,
  source,
}: Note & { href?: string; source?: string }) {
  return (
    <section
      aria-label={title}
      className="my-8 border-l-2 border-green-500 pl-4 sm:pl-6"
    >
      <div className="font-semibold leading-snug">
        <span className="text-green-700 dark:text-green-300 uppercase text-xs tracking-wider mr-3">
          {href ? 'От състезание' : 'Пример'}
        </span>
        {title}
      </div>
      {href && (
        <a className="text-sm" href={href}>
          {source}
        </a>
      )}
      <div className="mt-3 no-y-margin">{children}</div>
    </section>
  );
}
