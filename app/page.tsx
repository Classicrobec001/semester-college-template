import Image from 'next/image';
import type { Metadata } from 'next';
import { Star, GraduationCap, Sparkles } from 'lucide-react';
import { home } from '../data/home';
import { siteConfig, telHref } from '../data/siteConfig';
import { ICONS, type IconKey } from '../components/ui/IconCard';
import { container, sectionY, h2Class, leadClass, Button, ArrowLink } from '../components/ui/kit';
import { Reveal } from '../components/Reveal';

export const metadata: Metadata = {
  title: 'Semester College | Learning for every stage of life',
  description:
    'Semester College is an all-through school in Lagos offering rigorous academics and genuine care from primary through post-secondary. Explore our programmes, facilities, and admissions.'
};

function Ico({ name, className = 'h-5 w-5' }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} />;
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* ============================ HERO ============================ */}
      <section className={`${container} relative pb-10 pt-10 lg:pb-20 lg:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="max-w-xl">
            <h1
              className="lift font-display text-[clamp(2.6rem,6vw,5.25rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-ink [text-wrap:balance]"
              style={{ ['--d' as string]: '0s' }}
            >
              Learning for every stage of life
            </h1>
            <p
              className="lift mt-6 max-w-lg text-[1.125rem] leading-[1.65] text-body [text-wrap:pretty]"
              style={{ ['--d' as string]: '0.12s' }}
            >
              {home.hero.valueStatement}
            </p>
            <div className="lift mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ ['--d' as string]: '0.18s' }}>
              <Button href="/contact" variant="primary" arrow>
                Enquire Now
              </Button>
              <ArrowLink href="/about">Discover the school</ArrowLink>
            </div>

            <div className="lift mt-12 flex items-center gap-4" style={{ ['--d' as string]: '0.24s' }}>
              <div className="flex -space-x-2.5">
                {['A', 'O', 'M', 'T'].map((initial) => (
                  <span
                    key={initial}
                    className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-[0.8rem] font-semibold text-brand-700 ring-2 ring-bg"
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-amber">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-[0.85rem] text-muted">Loved by 1,200+ families</p>
              </div>
            </div>
          </div>

          {/* Hero photograph */}
          <div className="lift relative mx-auto w-full max-w-md lg:max-w-none" style={{ ['--d' as string]: '0.1s' }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-[var(--shadow-e2)]">
              <Image
                src={home.hero.image.src}
                alt={home.hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="ken-burns object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-ink/5" />
            </div>

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-surface/90 px-3.5 py-2 text-[0.8rem] font-semibold text-ink shadow-[var(--shadow-e1)] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Now enrolling 2026/27
            </div>

            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 shadow-[var(--shadow-e2)] sm:-left-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-xl font-extrabold leading-none text-ink">95%</div>
                <div className="mt-1 text-[0.78rem] text-muted">progress to university</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ STATS STRIP ============================ */}
      <section className={container}>
        <Reveal className="grid grid-cols-2 gap-y-8 rounded-3xl bg-surface-2 px-6 py-9 sm:px-10 lg:grid-cols-4">
          {home.heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-2 sm:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${
                i >= 2 ? 'border-t border-line pt-8 lg:border-t-0 lg:pt-0' : ''
              } lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-line`}
            >
              <div className="font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.02em] text-ink">
                {stat.value}
              </div>
              <div className="mt-2 text-[0.9rem] text-muted">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ============================ WHO WE ARE ============================ */}
      <section className={`${container} ${sectionY}`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)]">
              <Image
                src={home.whyChooseUs.image.src}
                alt={home.whyChooseUs.image.alt}
                fill
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="max-w-xl">
            <h2 className={h2Class}>{home.intro.heading}</h2>
            <p className={`mt-6 ${leadClass} text-[1.15rem]`}>{home.intro.body}</p>
            <div className="mt-8">
              <ArrowLink href="/about">Our story &amp; leadership</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ VALUES ============================ */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{home.values.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{home.values.intro}</p>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {home.values.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="lg:border-l lg:border-line lg:pl-8">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-brand-700 shadow-[var(--shadow-e1)]">
                  <Ico name={item.icon} />
                </span>
                <h3 className="mt-6 text-[1.15rem] font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-7 text-body">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ WHY CHOOSE US ============================ */}
      <section className={`${container} ${sectionY}`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="max-w-xl">
            <h2 className={h2Class}>{home.whyChooseUs.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{home.whyChooseUs.intro}</p>
            <ul className="mt-9 space-y-7">
              {home.whyChooseUs.items.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-xl bg-surface-2 text-brand-700">
                    <Ico name={item.icon} />
                  </span>
                  <div>
                    <h3 className="text-[1.05rem] font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-7 text-body">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)]">
              <Image
                src={home.intro.image.src}
                alt={home.intro.image.alt}
                fill
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ FACILITIES PREVIEW ============================ */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)] lg:sticky lg:top-28">
                <Image
                  src={home.facilities.image.src}
                  alt={home.facilities.image.alt}
                  fill
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div>
              <Reveal className="max-w-lg">
                <h2 className={h2Class}>{home.facilities.heading}</h2>
                <p className={`mt-5 ${leadClass}`}>{home.facilities.intro}</p>
              </Reveal>
              <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
                {home.facilities.items.map((item, i) => (
                  <Reveal key={item.title} delay={i * 0.05} className="bg-surface p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-brand-700">
                      <Ico name={item.icon} />
                    </span>
                    <h3 className="mt-4 text-[1rem] font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-6 text-body">{item.description}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-10">
                <Button href={home.facilities.cta.href} variant="secondary" arrow>
                  {home.facilities.cta.label}
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ ACHIEVEMENTS (white band) ============================ */}
      <section className="bg-surface">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{home.achievements.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{home.achievements.intro}</p>
          </Reveal>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {home.achievements.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.06}
                as="div"
                className="lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-line lg:[&:not(:first-child)]:pl-8"
              >
                <dt className="font-display text-[clamp(2.6rem,4.5vw,3.6rem)] font-extrabold leading-none tracking-[-0.02em] text-ink">
                  {stat.value}
                </dt>
                <dd className="mt-3 text-[0.95rem] leading-6 text-muted">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="mt-14">
            <Button href={home.achievements.cta.href} variant="primary" arrow>
              {home.achievements.cta.label}
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ============================ TESTIMONIALS ============================ */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{home.testimonials.heading}</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
          {home.testimonials.items.map((item, i) => {
            const initials = item.attribution
              .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('');
            return (
              <Reveal
                key={i}
                delay={i * 0.08}
                as="figure"
                className="flex h-full flex-col rounded-2xl bg-surface p-8 shadow-[var(--shadow-e1)]"
              >
                <blockquote className="flex-1 text-[1.05rem] leading-[1.65] text-ink [text-wrap:pretty]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-surface-2 text-[0.8rem] font-semibold text-brand-700">
                    {initials}
                  </span>
                  <span className="text-[0.9rem] font-medium text-muted">{item.attribution}</span>
                </figcaption>
              </Reveal>
            );
          })}
          </div>
        </div>
      </section>

      {/* ============================ CLOSING CTA (full-bleed) ============================ */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=2000&q=80"
          alt="The Semester College campus"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-950/80" />
        <div className={`${container} relative py-[clamp(5rem,10vw,8rem)]`}>
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-white [text-wrap:balance]">
                {home.contactCta.heading}
              </h2>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.7] text-brand-100 [text-wrap:pretty]">
                {home.contactCta.body}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button href={home.contactCta.cta.href} variant="onDark" arrow>
                  {home.contactCta.cta.label}
                </Button>
                <a
                  href={telHref(siteConfig.contact.phone)}
                  className="text-[0.95rem] font-semibold text-white/90 transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
