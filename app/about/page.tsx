import Image from 'next/image';
import type { Metadata } from 'next';
import { about } from '../../data/about';
import { coreValues } from '../../data/values';
import { IconCard } from '../../components/ui/IconCard';
import { FAQ } from '../../components/FAQ';

export const metadata: Metadata = {
  title: 'About Semester College | Our History, Mission & Leadership',
  description:
    "Learn about Semester College's history, mission, vision, core values, and leadership — an all-through school serving students from primary through post-secondary."
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';

export default function AboutPage() {
  return (
    <div>
      {/* 1. Page header */}
      <section className="bg-brand-50">
        <div className={`${containerClass} py-16 text-center lg:py-20`}>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {about.header.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{about.header.subtitle}</p>
        </div>
      </section>

      {/* 2. School history */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {about.history.heading}
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600">
              {about.history.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & vision */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {about.missionVision.heading}
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[about.missionVision.mission, about.missionVision.vision].map((card) => (
              <div key={card.title} className="rounded-xl border border-slate-200 bg-white p-8">
                <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-3 leading-8 text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core values (shared with homepage via data/values.ts) */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {about.values.heading}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{about.values.intro}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <IconCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Message from the Principal */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {about.principal.heading}
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-start">
            {/* Portrait (placeholder stock photo — swap via Cloudinary) */}
            <figure className="min-w-0">
              <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl ring-1 ring-slate-900/10">
                <Image
                  src={about.principal.image.src}
                  alt={about.principal.image.alt}
                  fill
                  sizes="(min-width: 1024px) 20rem, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
                  Placeholder
                </span>
              </div>
              <figcaption className="mt-2 max-w-xs text-xs text-slate-500">
                Placeholder photo — replace with a real Principal portrait via Cloudinary.
              </figcaption>
            </figure>

            {/* Message */}
            <div className="min-w-0">
              <blockquote className="space-y-4 text-lg leading-8 text-slate-700">
                {about.principal.message.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </blockquote>
              <div className="mt-6">
                <p className="font-bold text-slate-900">{about.principal.name}</p>
                <p className="text-sm text-brand-700">{about.principal.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accreditation & affiliations */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {about.accreditation.heading}
          </h2>
          <p className="mt-3 text-sm font-medium text-amber-700">{about.accreditation.note}</p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {Array.from({ length: about.accreditation.logoCount }).map((_, index) => (
              <div
                key={index}
                className="flex h-24 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm font-semibold text-slate-400"
              >
                [Logo]
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ (shared content from data/faq.ts) */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {about.faq.heading}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{about.faq.intro}</p>
            <div className="mt-8">
              <FAQ />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
