import type { ReactNode } from 'react';

// Shared layout/style primitives so every page matches the homepage exactly.

export const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';
export const sectionPad = 'py-24 lg:py-32';

export const headingClass =
  'font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-tight text-slate-900 [text-wrap:balance]';

export const primaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

export const ghostBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

/** Small-caps section label (the homepage's kicker style). */
export function Label({ children, tone = 'text-brand-600' }: { children: ReactNode; tone?: string }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${tone}`}>{children}</p>;
}

/** Page header band used at the top of every inner page. */
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-brand-50">
      <div className={`${containerClass} py-16 text-center lg:py-24`}>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-tight text-slate-950 [text-wrap:balance]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
