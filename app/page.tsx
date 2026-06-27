import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { MapPin, Phone, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { home } from '../data/home';
import { siteConfig } from '../data/siteConfig';
import { ICONS } from '../components/ui/IconCard';

// Homepage-scoped display font (other routes stay on Inter via globals.css).
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Semester College | Welcome to Our Community',
  description:
    'Semester College offers rigorous academics and character development from primary through post-secondary education. Learn about our programs, facilities, and admissions.'
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';
const sectionPad = 'py-24 lg:py-32';
const headingClass =
  'font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-tight text-slate-900 [text-wrap:balance]';
const primaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';
const ghostBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

function Label({ children, tone = 'text-brand-600' }: { children: React.ReactNode; tone?: string }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${tone}`}>{children}</p>;
}

function iconFor(key: string) {
  return ICONS[key] ?? Sparkles;
}

export default function Home() {
  return (
    <div className={display.variable}>
      {/* 1. Hero — photo-led, immersive */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={home.hero.image.src}
          alt={home.hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/65" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-slate-950/50" />

        <div className={`${containerClass} flex min-h-[78vh] flex-col justify-end py-20 lg:min-h-[86vh] lg:py-28`}>
          <div className="hero-rise max-w-3xl">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
              {home.hero.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-white/90 sm:text-2xl">{home.hero.tagline}</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              {home.hero.valueStatement}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href={home.hero.primaryCta.href} className={primaryBtnClass}>
                {home.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={home.hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                {home.hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who we are — editorial: text left / image right */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <Label>About the school</Label>
              <h2 className={`mt-4 ${headingClass}`}>{home.intro.heading}</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 [text-wrap:pretty]">
                {home.intro.body}
              </p>
            </div>
            <div className="min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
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

      {/* 3. Core values — airy, borderless */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Our values</Label>
            <h2 className={`mt-4 ${headingClass}`}>{home.values.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{home.values.intro}</p>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {home.values.items.map((item) => {
              const Icon = iconFor(item.icon);
              return (
                <div key={item.title}>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why choose us — editorial: image left / text right */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="order-last min-w-0 lg:order-first">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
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
              <Label>Why Semester College</Label>
              <h2 className={`mt-4 ${headingClass}`}>{home.whyChooseUs.heading}</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">{home.whyChooseUs.intro}</p>
              <ul className="mt-8 space-y-6">
                {home.whyChooseUs.items.map((item) => {
                  const Icon = iconFor(item.icon);
                  return (
                    <li key={item.title} className="flex gap-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-50 text-brand-600">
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

      {/* 5. Facilities preview — editorial: text left / image right */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <Label>Campus &amp; facilities</Label>
              <h2 className={`mt-4 ${headingClass}`}>{home.facilities.heading}</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">{home.facilities.intro}</p>
              <ul className="mt-8 space-y-5">
                {home.facilities.items.map((item) => {
                  const Icon = iconFor(item.icon);
                  return (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-slate-200">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10">
                <Link href={home.facilities.cta.href} className={ghostBtnClass}>
                  {home.facilities.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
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

      {/* 6. Achievements — white, large blue numbers */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>By the numbers</Label>
            <h2 className={`mt-4 ${headingClass}`}>{home.achievements.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{home.achievements.intro}</p>
          </div>
          <dl className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {home.achievements.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-5xl font-extrabold tracking-tight text-brand-600">
                  {stat.value}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-slate-600">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12">
            <Link href={home.achievements.cta.href} className={ghostBtnClass}>
              {home.achievements.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Testimonials — airy blockquotes */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Community</Label>
            <h2 className={`mt-4 ${headingClass}`}>{home.testimonials.heading}</h2>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {home.testimonials.items.map((item, index) => (
              <figure key={index} className="flex h-full flex-col">
                <blockquote className="flex-1 text-lg leading-8 text-slate-700">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-200 pt-4 text-sm font-medium text-slate-500">
                  {item.attribution}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. News & events — airy editorial list */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>News &amp; events</Label>
            <h2 className={`mt-4 ${headingClass}`}>{home.news.heading}</h2>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {home.news.items.map((item, index) => (
              <article key={index} className="flex h-full flex-col border-t border-slate-200 pt-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
                  <span>{item.tag}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-400">{item.date}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA — the single deliberate blue block */}
      <section className="bg-brand-700 text-white">
        <div className={`${containerClass} py-24 lg:py-28`}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="min-w-0">
              <Label tone="text-brand-200">Visit us</Label>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-tight text-white [text-wrap:balance]">
                {home.contactCta.heading}
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-brand-100">{home.contactCta.body}</p>
              <div className="mt-8">
                <Link
                  href={home.contactCta.cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
                >
                  {home.contactCta.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <dl className="space-y-4 text-brand-100">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-none text-white" />
                  <dd>{siteConfig.contact.address}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 flex-none text-white" />
                  <dd>
                    <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white">
                      {siteConfig.contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 flex-none text-white" />
                  <dd>
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
