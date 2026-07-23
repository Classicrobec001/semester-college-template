// Shared layout/style primitives so every page matches the homepage exactly.

import { Highlight, lastWord, HL } from './theme';

export const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';
export const sectionPad = 'py-24 lg:py-32';

export const headingClass =
  'font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]';

/** Page header band used at the top of every inner page (energetic, blob-lit). */
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-tint-blue">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="float-soft absolute -left-16 top-8 h-44 w-44 rounded-full bg-violet-200/50 blur-2xl" />
        <div className="float-soft-slow absolute right-[10%] top-6 h-28 w-28 rounded-full bg-sun-200/60 blur-xl" />
        <div className="float-soft absolute -right-12 -bottom-10 h-52 w-52 rounded-full bg-coral-100/70 blur-2xl" />
      </div>
      <div className={`${containerClass} py-20 text-center lg:py-28`}>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
          <Highlight text={title} word={lastWord(title)} className={HL.coral} />
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 [text-wrap:pretty]">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
