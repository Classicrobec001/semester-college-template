import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Route } from 'next';

/* ---- Layout primitives --------------------------------------------------- */
export const container = 'mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12';
export const sectionY = 'py-[clamp(5rem,10vw,9rem)]';

/** Large, centered editorial page intro used at the top of every inner page. */
export function PageHeader({
  title,
  subtitle,
  kicker
}: {
  title: string;
  subtitle?: string;
  kicker?: string;
}) {
  return (
    <section className={container}>
      <div className="mx-auto max-w-3xl pb-2 pt-16 text-center lg:pt-24">
        {kicker && <p className="text-[0.9rem] font-semibold text-brand-700">{kicker}</p>}
        <h1 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink [text-wrap:balance]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-xl text-[1.125rem] leading-[1.65] text-body [text-wrap:pretty]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

/* ---- Type --------------------------------------------------------------- */
/** Section display heading — restrained, confident, balanced. */
export const h2Class =
  'font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink [text-wrap:balance]';
/** Standing intro paragraph under a heading. */
export const leadClass = 'text-[1.0625rem] leading-[1.7] text-body [text-wrap:pretty]';

/* ---- Buttons ------------------------------------------------------------- */
const base =
  'group inline-flex items-center justify-center gap-2 rounded-full text-[0.95rem] font-semibold transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60';

const variants = {
  primary: 'bg-brand-600 px-6 py-3 text-white shadow-[var(--shadow-brand)] hover:bg-brand-700 active:translate-y-px',
  secondary: 'bg-surface px-6 py-3 text-ink ring-1 ring-line hover:ring-brand-300 hover:text-brand-700 active:translate-y-px',
  ghost: 'px-1 py-1 text-brand-700 hover:text-brand-800',
  onDark: 'bg-white px-6 py-3 text-brand-800 hover:bg-brand-50 active:translate-y-px'
} as const;

type Variant = keyof typeof variants;

export function Button({
  href,
  children,
  variant = 'primary',
  arrow = false,
  className = ''
}: {
  href: Route | string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href as Route} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {arrow && (
        <ArrowRight className="h-[1.05em] w-[1.05em] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

/** Text link with a trailing arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  className = ''
}: {
  href: Route | string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href as Route}
      className={`group inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-brand-700 transition-colors hover:text-brand-800 ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
    </Link>
  );
}
