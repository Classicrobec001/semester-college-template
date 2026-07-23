/**
 * Energetic design system shared across every page.
 *
 * These are the same accent maps and atoms the homepage was built with — moved
 * here so About/Facilities/Achievements/Gallery/Contact reuse them verbatim and
 * the whole site reads as one cohesive, bright EdTech brand.
 */

/* ---- Accent system ------------------------------------------------------- */
export type Accent = 'blue' | 'violet' | 'coral' | 'sun';

/** Icon chip on a light tint — accent glyphs verified ≥3:1 on each tint. */
export const CHIP: Record<Accent, string> = {
  blue: 'bg-brand-50 text-brand-600',
  violet: 'bg-violet-50 text-violet-600',
  coral: 'bg-coral-50 text-coral-700',
  sun: 'bg-sun-50 text-sun-700'
};

/** Heading-keyword colour — used only on large display text (≥3:1 on white). */
export const HL: Record<Accent, string> = {
  blue: 'text-brand-600',
  violet: 'text-violet-600',
  coral: 'text-coral-700',
  sun: 'text-sun-700'
};

/** Tag pill / tinted card fill — dark accent text on a light tint, ≥4.5:1. */
export const TAG: Record<Accent, string> = {
  blue: 'bg-brand-50 text-brand-700',
  violet: 'bg-violet-50 text-violet-800',
  coral: 'bg-coral-50 text-coral-800',
  sun: 'bg-sun-50 text-sun-800'
};

export const DOT: Record<Accent, string> = {
  blue: 'bg-brand-500',
  violet: 'bg-violet-500',
  coral: 'bg-coral-500',
  sun: 'bg-sun-500'
};

/** Cycle accents across a list of cards for a lively, multi-colour rhythm. */
export const CYCLE: Accent[] = ['blue', 'violet', 'coral', 'sun'];

/* ---- Button atoms -------------------------------------------------------- */
export const primaryPill =
  'inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

export const ghostPill =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-200 bg-white px-7 py-3 text-base font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

/* ---- Helpers ------------------------------------------------------------- */
/** Highlights the first occurrence of `word` inside `text` with an accent colour. */
export function Highlight({ text, word, className }: { text: string; word: string; className: string }) {
  const i = text.toLowerCase().indexOf(word.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className={className}>{text.slice(i, i + word.length)}</span>
      {text.slice(i + word.length)}
    </>
  );
}

/** The last word of a heading — the default keyword to accent-highlight. */
export function lastWord(text: string): string {
  const parts = text.trim().split(/\s+/);
  return parts[parts.length - 1] || text;
}
