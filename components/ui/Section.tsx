// Shared layout/style primitives so every page matches the homepage exactly.

export const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';
// One section rhythm site-wide — matches the homepage's content sections.
export const sectionPad = 'py-20 lg:py-28';

export const headingClass =
  'font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]';

/** Page header band used at the top of every inner page (energetic, blob-lit). */
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-tint-blue">
      <div className={`${containerClass} py-16 text-center lg:py-24`}>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 [text-wrap:pretty]">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
