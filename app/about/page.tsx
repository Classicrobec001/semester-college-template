import Image from 'next/image';
import type { Metadata } from 'next';
import { about } from '../../data/about';
import { coreValues } from '../../data/values';
import { IconCard } from '../../components/ui/IconCard';
import { FAQ } from '../../components/FAQ';
import { Label, PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';

export const metadata: Metadata = {
  title: 'About Semester College | Our History, Mission & Leadership',
  description:
    "Learn about Semester College's history, mission, vision, core values, and leadership — an all-through school serving students from primary through post-secondary."
};

// Sample campus photo — swap for a real Semester College photo via Cloudinary.
const historyImage = {
  src: 'https://images.unsplash.com/photo-1774600787271-86f8f714c410?auto=format&fit=crop&w=1200&q=80',
  alt: 'The Semester College campus'
};

export default function AboutPage() {
  return (
    <div>
      {/* 1. Page header */}
      <PageHeader title={about.header.title} subtitle={about.header.subtitle} />

      {/* 2. School history — editorial: text left / photo right */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <Label>Our story</Label>
              <h2 className={`mt-4 ${headingClass}`}>{about.history.heading}</h2>
              <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600 [text-wrap:pretty]">
                {about.history.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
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

      {/* 3. Mission & vision */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Mission &amp; vision</Label>
          <h2 className={`mt-4 ${headingClass}`}>{about.missionVision.heading}</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[about.missionVision.mission, about.missionVision.vision].map((card) => (
              <div key={card.title} className="rounded-2xl bg-white p-8 ring-1 ring-slate-200">
                <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-3 leading-8 text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core values — airy, shared with homepage */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Our values</Label>
            <h2 className={`mt-4 ${headingClass}`}>{about.values.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{about.values.intro}</p>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <IconCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Message from the Principal — editorial: portrait left / message right */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Leadership</Label>
          <h2 className={`mt-4 ${headingClass}`}>{about.principal.heading}</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-[20rem_1fr] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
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
              <blockquote className="space-y-5 text-lg leading-8 text-slate-700">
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
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Accreditation</Label>
            <h2 className={`mt-4 ${headingClass}`}>{about.accreditation.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{about.accreditation.intro}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {about.accreditation.affiliations.map((name) => (
              <span
                key={name}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ — shared content from data/faq.ts */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="mx-auto max-w-3xl">
            <Label>Questions</Label>
            <h2 className={`mt-4 ${headingClass}`}>{about.faq.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{about.faq.intro}</p>
            <div className="mt-8">
              <FAQ />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
