import Image from 'next/image';
import type { Metadata } from 'next';
import { about } from '../../data/about';
import { coreValues } from '../../data/values';
import { IconCard } from '../../components/ui/IconCard';
import { FAQ } from '../../components/FAQ';
import { PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';
import { TAG, CYCLE } from '../../components/ui/theme';

export const metadata: Metadata = {
  title: 'About Semester College | Our History, Mission & Leadership',
  description:
    "Learn about Semester College's history, mission, vision, core values, and leadership — an all-through school serving students from primary through post-secondary."
};

// Sample campus photo — swap for a real Semester College photo via Cloudinary.
const historyImage = {
  src: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80',
  alt: 'The Semester College campus'
};

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* 1. Page header */}
      <PageHeader title={about.header.title} subtitle={about.header.subtitle} />

      {/* 2. School history — text left / photo-in-blob right */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <h2 className={headingClass}>
                {about.history.heading}
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600 [text-wrap:pretty]">
                {about.history.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-sun-100" />
              <div aria-hidden className="float-soft absolute -bottom-5 -left-5 h-20 w-20 rounded-2xl bg-brand-200/70" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={historyImage.src}
                  alt={historyImage.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & vision — soft blue field */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              {about.missionVision.heading}
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[about.missionVision.mission, about.missionVision.vision].map((card) => (
              <div key={card.title} className="rounded-3xl bg-white p-8 shadow-soft">
                <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-3 leading-8 text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core values — energetic cards, cycling accents */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              {about.values.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{about.values.intro}</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => (
              <IconCard key={value.title} {...value} accent={CYCLE[i % CYCLE.length]} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Message from the Principal — soft blue field, portrait in blob */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              {about.principal.heading}
            </h2>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[20rem_1fr] lg:items-start lg:gap-16">
            <div className="relative mx-auto w-full max-w-xs">
              <div aria-hidden className="absolute -left-5 -top-5 -z-10 h-32 w-32 rounded-full bg-sun-100" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={about.principal.image.src}
                  alt={about.principal.image.alt}
                  fill
                  sizes="(min-width: 1024px) 20rem, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <blockquote className="space-y-5 text-lg leading-8 text-slate-700 [text-wrap:pretty]">
                {about.principal.message.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </blockquote>
              <div className="mt-6">
                <p className="font-bold text-slate-900">{about.principal.name}</p>
                <p className="text-sm font-semibold text-brand-700">{about.principal.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accreditation & affiliations — white, colourful pills */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              {about.accreditation.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{about.accreditation.intro}</p>
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            {about.accreditation.affiliations.map((name, i) => (
              <span
                key={name}
                className={`inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold ${TAG[CYCLE[i % CYCLE.length]]}`}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ — soft blue field */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="mx-auto max-w-3xl">
            <h2 className={headingClass}>
              {about.faq.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{about.faq.intro}</p>
            <div className="mt-12">
              <FAQ />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
