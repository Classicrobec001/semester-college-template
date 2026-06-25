import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { home } from '../data/home';
import { siteConfig } from '../data/siteConfig';
import { IconCard } from '../components/ui/IconCard';

export const metadata: Metadata = {
  title: 'Semester College | Welcome to Our Community',
  description:
    'Semester College offers rigorous academics and character development from primary through post-secondary education. Learn about our programs, facilities, and admissions.'
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';
const primaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';
const secondaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-brand-300 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2';

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-3 leading-7 text-slate-600">{intro}</p> : null}
    </div>
  );
}

function PlaceholderBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
      Placeholder
    </span>
  );
}

export default function Home() {
  return (
    <div>
      {/* 1. Hero */}
      <section className="bg-brand-50">
        <div className={`${containerClass} py-20 text-center lg:py-28`}>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {home.hero.name}
          </h1>
          <p className="mx-auto mt-4 text-xl font-semibold text-brand-700 sm:text-2xl">
            {home.hero.tagline}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {home.hero.valueStatement}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={home.hero.primaryCta.href} className={primaryBtnClass}>
              {home.hero.primaryCta.label}
            </Link>
            <Link href={home.hero.secondaryCta.href} className={secondaryBtnClass}>
              {home.hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {home.intro.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{home.intro.body}</p>
          </div>
        </div>
      </section>

      {/* 3. Core values */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={home.values.heading} intro={home.values.intro} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.values.items.map((item) => (
              <IconCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={home.whyChooseUs.heading} intro={home.whyChooseUs.intro} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.whyChooseUs.items.map((item) => (
              <IconCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Facilities preview */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={home.facilities.heading} intro={home.facilities.intro} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.facilities.items.map((item) => (
              <IconCard key={item.title} {...item} />
            ))}
          </div>
          <div className="mt-10">
            <Link href={home.facilities.cta.href} className={secondaryBtnClass}>
              {home.facilities.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Academic excellence & achievements */}
      <section className="bg-brand-700 text-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {home.achievements.heading}
            </h2>
            <p className="mt-3 leading-7 text-brand-100">{home.achievements.intro}</p>
          </div>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.achievements.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-4xl font-extrabold tracking-tight">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-6 text-brand-100">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <Link
              href={home.achievements.cta.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
            >
              {home.achievements.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Testimonials (PLACEHOLDER content) */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={home.testimonials.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.testimonials.items.map((item, index) => (
              <figure
                key={index}
                className="flex flex-col rounded-xl border border-dashed border-amber-300 bg-amber-50/40 p-6"
              >
                <PlaceholderBadge />
                <blockquote className="mt-4 flex-1 text-slate-700">“{item.quote}”</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-slate-500">
                  {item.attribution}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Latest news & events (PLACEHOLDER content) */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={home.news.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.news.items.map((item, index) => (
              <article
                key={index}
                className="flex flex-col rounded-xl border border-dashed border-amber-300 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                    {item.tag}
                  </span>
                  <PlaceholderBadge />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{item.date}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <section className="bg-brand-800 text-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {home.contactCta.heading}
              </h2>
              <p className="mt-4 max-w-xl leading-8 text-brand-100">{home.contactCta.body}</p>
              <div className="mt-8">
                <Link
                  href={home.contactCta.cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-brand-800 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800"
                >
                  {home.contactCta.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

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
      </section>
    </div>
  );
}
