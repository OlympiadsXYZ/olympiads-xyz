import * as React from 'react';

type Note = { title: string; children: React.ReactNode };

export function Idea({ title, children }: Note) {
  return (
    <aside aria-label={title} className="my-6 border-l-4 border-blue-400 pl-4">
      <div className="font-semibold text-blue-800 dark:text-blue-200">
        <span className="uppercase text-xs tracking-wider mr-3">Идея</span>
        {title}
      </div>
      <div className="mt-2 no-y-margin">{children}</div>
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
