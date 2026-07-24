import Image from 'next/image';
import type { Metadata } from 'next';
import { about } from '../../data/about';
import { coreValues } from '../../data/values';
import { IconCard } from '../../components/ui/IconCard';
import { FAQ } from '../../components/FAQ';
import { PageHeader, container, sectionY, h2Class, leadClass } from '../../components/ui/kit';
import { Reveal } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'About Semester College | Our History, Mission & Leadership',
  description:
    "Learn about Semester College's history, mission, vision, core values, and leadership — an all-through school serving students from primary through post-secondary."
};

const historyImage = {
  src: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80',
  alt: 'The Semester College campus'
};

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <PageHeader title={about.header.title} subtitle={about.header.subtitle} />

      {/* History — editorial split */}
      <section className={`${container} ${sectionY}`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="max-w-xl">
            <h2 className={h2Class}>{about.history.heading}</h2>
            <div className="mt-6 space-y-5 text-[1.0625rem] leading-[1.75] text-body [text-wrap:pretty]">
              {about.history.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)]">
              <Image src={historyImage.src} alt={historyImage.alt} fill sizes="(min-width:1024px) 46vw, 92vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{about.missionVision.heading}</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2">
            {[about.missionVision.mission, about.missionVision.vision].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08} className="bg-surface p-8 sm:p-10">
                <h3 className="text-[1.35rem] font-bold text-ink">{card.title}</h3>
                <p className="mt-4 text-[1.0625rem] leading-[1.75] text-body [text-wrap:pretty]">{card.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{about.values.heading}</h2>
          <p className={`mt-5 ${leadClass}`}>{about.values.intro}</p>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.06} className="lg:border-l lg:border-line lg:pl-8">
              <IconCard icon={value.icon} title={value.title} description={value.description} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Principal */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{about.principal.heading}</h2>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-[22rem_1fr] lg:items-start lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-xs lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)]">
                <Image src={about.principal.image.src} alt={about.principal.image.alt} fill sizes="(min-width:1024px) 22rem, 90vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <blockquote className="space-y-5 text-[1.15rem] leading-[1.7] text-ink [text-wrap:pretty]">
                {about.principal.message.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </blockquote>
              <div className="mt-7 border-t border-line pt-5">
                <p className="font-bold text-ink">{about.principal.name}</p>
                <p className="mt-0.5 text-[0.95rem] text-muted">{about.principal.title}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{about.accreditation.heading}</h2>
          <p className={`mt-5 ${leadClass}`}>{about.accreditation.intro}</p>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap gap-3">
          {about.accreditation.affiliations.map((name) => (
            <span
              key={name}
              className="inline-flex items-center rounded-full bg-surface-2 px-5 py-2.5 text-[0.9rem] font-medium text-body ring-1 ring-line"
            >
              {name}
            </span>
          ))}
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className={h2Class}>{about.faq.heading}</h2>
              <p className={`mt-5 ${leadClass}`}>{about.faq.intro}</p>
            </Reveal>
            <Reveal className="mt-10">
              <FAQ />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
