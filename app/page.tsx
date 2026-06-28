import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode, CSSProperties } from 'react';
import type { Metadata } from 'next';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
  Star,
  GraduationCap,
  Quote,
  CalendarDays
} from 'lucide-react';
import { home } from '../data/home';
import { siteConfig, telHref } from '../data/siteConfig';
import { ICONS, type IconKey } from '../components/ui/IconCard';
import { containerClass, headingClass } from '../components/ui/Section';

export const metadata: Metadata = {
  title: 'Semester College | Learning for every stage of life',
  description:
    'Semester College is a vibrant all-through school in Lagos offering rigorous academics and character development from primary through post-secondary. Explore our programmes, facilities, and admissions.'
};

function iconFor(key: IconKey) {
  return ICONS[key] ?? Sparkles;
}

/* ---- Energetic accent system -------------------------------------------- */
type Accent = 'blue' | 'violet' | 'coral' | 'sun';

/** Icon chip on a light tint — accent glyphs verified ≥3:1 on each tint. */
const CHIP: Record<Accent, string> = {
  blue: 'bg-brand-50 text-brand-600',
  violet: 'bg-violet-50 text-violet-600',
  coral: 'bg-coral-50 text-coral-700',
  sun: 'bg-sun-50 text-sun-700'
};

/** Heading-keyword colour — used only on large display text (≥3:1 on white). */
const HL: Record<Accent, string> = {
  blue: 'text-brand-600',
  violet: 'text-violet-600',
  coral: 'text-coral-700',
  sun: 'text-sun-700'
};

/** Tag pill — dark accent text on a light tint, ≥4.5:1 for small text. */
const TAG: Record<Accent, string> = {
  blue: 'bg-brand-50 text-brand-700',
  violet: 'bg-violet-50 text-violet-800',
  coral: 'bg-coral-50 text-coral-800',
  sun: 'bg-sun-50 text-sun-800'
};

const DOT: Record<Accent, string> = {
  blue: 'bg-brand-500',
  violet: 'bg-violet-500',
  coral: 'bg-coral-500',
  sun: 'bg-sun-500'
};

const CYCLE: Accent[] = ['blue', 'violet', 'coral', 'sun'];

/* ---- Shared local atoms (homepage only) --------------------------------- */
const primaryPill =
  'inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

const ghostPill =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-200 bg-white px-7 py-3.5 text-base font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

/** Highlights the first occurrence of `word` inside `text` with an accent colour. */
function Highlight({ text, word, className }: { text: string; word: string; className: string }) {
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

/** Pill kicker — a small rounded chip with a coloured dot. */
function Kicker({ accent, children }: { accent: Accent; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${TAG[accent]}`}
    >
      <span className={`h-2 w-2 rounded-full ${DOT[accent]}`} />
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — bright, cut-out student on a coloured disc with floating depth */}
      <section className="relative isolate overflow-hidden bg-tint-blue">
        {/* decorative floating shapes */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="float-soft absolute -left-16 top-24 h-44 w-44 rounded-full bg-violet-200/50 blur-2xl" />
          <div className="float-soft-slow absolute right-[8%] top-10 h-28 w-28 rounded-full bg-sun-200/60 blur-xl" />
          <div className="float-soft absolute -right-10 bottom-16 h-52 w-52 rounded-full bg-coral-100/70 blur-2xl" />
        </div>

        <div className={`${containerClass} grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1.05fr_minmax(0,0.95fr)] lg:gap-8 lg:py-24`}>
          {/* copy */}
          <div className="hero-rise max-w-xl">
            <Kicker accent="sun">Welcome to Semester College</Kicker>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.6vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-slate-900 [text-wrap:balance]">
              <Highlight text={home.hero.tagline} word="every stage" className={HL.coral} />
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600 [text-wrap:pretty]">
              {home.hero.valueStatement}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href={home.hero.primaryCta.href} className={primaryPill}>
                {home.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={home.hero.secondaryCta.href} className={ghostPill}>
                {home.hero.secondaryCta.label}
              </Link>
            </div>

            {/* trust row */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {(['blue', 'violet', 'coral', 'sun'] as Accent[]).map((a, i) => (
                  <span
                    key={a}
                    className={`grid h-10 w-10 place-items-center rounded-full border-2 border-tint-blue text-sm font-bold ${CHIP[a]}`}
                  >
                    {['A', 'O', 'M', 'T'][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-sun-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-sm font-medium text-slate-600">Loved by 1,200+ families</p>
              </div>
            </div>
          </div>

          {/* cut-out portrait on a coloured disc */}
          <div className="hero-rise-delay relative mx-auto w-full max-w-md">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-200 via-brand-100 to-coral-100"
            />
            <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-[2.5rem] shadow-card">
              <Image
                src={home.hero.image.src}
                alt={home.hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            {/* floating badge — enrolment */}
            <div className="float-soft absolute -left-4 top-8 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-float backdrop-blur sm:-left-8">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm font-semibold text-slate-800">Now enrolling 2026/27</span>
            </div>

            {/* floating badge — outcome stat */}
            <div className="float-soft-slow absolute -right-3 bottom-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-float sm:-right-6">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${CHIP.coral}`}>
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-xl font-extrabold leading-none text-slate-900">95%</div>
                <div className="mt-1 text-xs font-medium text-slate-500">to university</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR — overlaps the hero seam for depth */}
      <section className="bg-white">
        <div className={containerClass}>
          <div className="relative z-10 -mt-12 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl bg-white px-8 py-10 shadow-card lg:grid-cols-4 lg:-mt-16">
            {home.heroStats.map((stat, i) => {
              const accent = CYCLE[i % CYCLE.length];
              const Icon = iconFor(stat.icon);
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-slate-100 lg:[&:not(:first-child)]:pl-6"
                >
                  <span className={`grid h-12 w-12 flex-none place-items-center rounded-2xl ${CHIP[accent]}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-sm leading-snug text-slate-600">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE — text left / image-in-blob right */}
      <section className="bg-white">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <Kicker accent="blue">About the school</Kicker>
              <h2 className={`mt-5 ${headingClass}`}>
                <Highlight text={home.intro.heading} word="we are" className={HL.blue} />
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 [text-wrap:pretty]">
                {home.intro.body}
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden
                className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-sun-100"
              />
              <div
                aria-hidden
                className="float-soft absolute -bottom-5 -left-5 h-20 w-20 rounded-2xl bg-violet-200/70"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={home.intro.image.src}
                  alt={home.intro.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES — colourful, staggered cards on a soft violet field */}
      <section className="bg-tint-violet">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="max-w-2xl">
            <Kicker accent="violet">What we stand for</Kicker>
            <h2 className={`mt-5 ${headingClass}`}>
              <Highlight text={home.values.heading} word="core values" className={HL.violet} />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{home.values.intro}</p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.values.items.map((item, i) => {
              const accent = CYCLE[i % CYCLE.length];
              const Icon = iconFor(item.icon);
              return (
                <div
                  key={item.title}
                  style={{ '--rise-delay': `${i * 90}ms` } as CSSProperties}
                  className={`rise-in rounded-3xl bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-card lg:[&:nth-child(even)]:translate-y-6`}
                >
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${CHIP[accent]}`}>
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US — image-in-blob left / feature list right */}
      <section className="bg-white">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative order-last mx-auto w-full max-w-md lg:order-first">
              <div
                aria-hidden
                className="absolute -left-6 -bottom-6 -z-10 h-44 w-44 rounded-full bg-coral-100"
              />
              <div
                aria-hidden
                className="float-soft absolute -right-4 -top-4 h-16 w-16 rounded-2xl bg-brand-100"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={home.whyChooseUs.image.src}
                  alt={home.whyChooseUs.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <Kicker accent="coral">Why Semester College</Kicker>
              <h2 className={`mt-5 ${headingClass}`}>
                <Highlight text={home.whyChooseUs.heading} word="choose" className={HL.coral} />
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">{home.whyChooseUs.intro}</p>
              <ul className="mt-8 space-y-5">
                {home.whyChooseUs.items.map((item, i) => {
                  const accent = CYCLE[i % CYCLE.length];
                  const Icon = iconFor(item.icon);
                  return (
                    <li key={item.title} className="flex gap-4">
                      <span className={`mt-0.5 grid h-11 w-11 flex-none place-items-center rounded-2xl ${CHIP[accent]}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FACILITIES — feature cards left / image right, on a soft blue field */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <Kicker accent="blue">Campus &amp; facilities</Kicker>
              <h2 className={`mt-5 ${headingClass}`}>
                <Highlight text={home.facilities.heading} word="learning" className={HL.blue} />
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">{home.facilities.intro}</p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {home.facilities.items.map((item, i) => {
                  const accent = CYCLE[i % CYCLE.length];
                  const Icon = iconFor(item.icon);
                  return (
                    <div key={item.title} className="rounded-2xl bg-white p-5 shadow-soft">
                      <span className={`grid h-11 w-11 place-items-center rounded-xl ${CHIP[accent]}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-9">
                <Link href={home.facilities.cta.href} className={ghostPill}>
                  {home.facilities.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden
                className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-violet-200/60"
              />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={home.facilities.image.src}
                  alt={home.facilities.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ACHIEVEMENTS — multi-colour stat numbers */}
      <section className="bg-white">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="max-w-2xl">
            <Kicker accent="sun">By the numbers</Kicker>
            <h2 className={`mt-5 ${headingClass}`}>
              <Highlight text={home.achievements.heading} word="achievement" className={HL.sun} />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{home.achievements.intro}</p>
          </div>
          <dl className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.achievements.stats.map((stat, i) => {
              const accent = CYCLE[i % CYCLE.length];
              return (
                <div key={stat.label} className={`rounded-3xl ${TAG[accent].split(' ')[0]} p-7`}>
                  <dt className={`font-display text-5xl font-extrabold tracking-tight ${HL[accent]}`}>
                    {stat.value}
                  </dt>
                  <dd className="mt-3 text-sm leading-6 text-slate-700">{stat.label}</dd>
                </div>
              );
            })}
          </dl>
          <div className="mt-10">
            <Link href={home.achievements.cta.href} className={ghostPill}>
              {home.achievements.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS — quote cards on a soft violet field */}
      <section className="bg-tint-violet">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="max-w-2xl">
            <Kicker accent="violet">Community</Kicker>
            <h2 className={`mt-5 ${headingClass}`}>
              <Highlight text={home.testimonials.heading} word="community" className={HL.violet} />
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.testimonials.items.map((item, i) => {
              const accent = CYCLE[i % CYCLE.length];
              const initials = item.attribution
                .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('');
              return (
                <figure
                  key={i}
                  className={`flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft ${i === 1 ? 'lg:-translate-y-4' : ''}`}
                >
                  <Quote className={`h-9 w-9 ${HL[accent]}`} />
                  <blockquote className="mt-4 flex-1 text-base leading-7 text-slate-700">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span className={`grid h-11 w-11 flex-none place-items-center rounded-full text-sm font-bold ${CHIP[accent]}`}>
                      {initials}
                    </span>
                    <span className="text-sm font-medium text-slate-600">{item.attribution}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. NEWS & EVENTS — cards with coloured category pills */}
      <section className="bg-white">
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="max-w-2xl">
            <Kicker accent="coral">Stay in the loop</Kicker>
            <h2 className={`mt-5 ${headingClass}`}>
              <Highlight text={home.news.heading} word="news & events" className={HL.coral} />
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.news.items.map((item, i) => {
              const accent: Accent =
                item.tag === 'Sports' ? 'coral' : item.tag === 'Events' ? 'violet' : 'blue';
              return (
                <article
                  key={i}
                  className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${TAG[accent]}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${DOT[accent]}`} />
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONTACT CTA — the bold colour block */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 via-brand-700 to-violet-700">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="float-soft absolute -right-10 -top-10 h-56 w-56 rounded-full bg-coral-500/25 blur-2xl" />
          <div className="float-soft-slow absolute left-[12%] bottom-0 h-40 w-40 rounded-full bg-sun-400/20 blur-2xl" />
        </div>
        <div className={`${containerClass} py-20 lg:py-28`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="min-w-0">
              <Kicker accent="sun">Visit us</Kicker>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-[-0.02em] text-white [text-wrap:balance]">
                <Highlight text={home.contactCta.heading} word="for yourself" className="text-sun-400" />
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-brand-100">{home.contactCta.body}</p>
              <div className="mt-9">
                <Link
                  href={home.contactCta.cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
                >
                  {home.contactCta.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <dl className="grid gap-4">
              {[
                { Icon: MapPin, node: siteConfig.contact.address },
                {
                  Icon: Phone,
                  node: (
                    <a href={telHref(siteConfig.contact.phone)} className="transition hover:text-white">
                      {siteConfig.contact.phone}
                    </a>
                  )
                },
                {
                  Icon: Mail,
                  node: (
                    <a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-white">
                      {siteConfig.contact.email}
                    </a>
                  )
                }
              ].map(({ Icon, node }, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-2xl bg-white/10 px-5 py-4 text-brand-50 backdrop-blur-sm"
                >
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-white/15 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <dd className="pt-1.5 leading-7">{node}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
