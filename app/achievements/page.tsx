import type { Metadata } from 'next';
import { Trophy, Medal, Award, GraduationCap, Quote, type LucideIcon } from 'lucide-react';
import { achievementsPage } from '../../data/achievements';
import type { AwardItem } from '../../data/achievements';
import { PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';
import { type Accent, Highlight, HL, TAG, CHIP, CYCLE, lastWord } from '../../components/ui/theme';

function AwardCard({ icon: Icon, item, accent }: { icon: LucideIcon; item: AwardItem; accent: Accent }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft transition hover:-translate-y-1.5 hover:shadow-card">
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${CHIP[accent]}`}>
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-base font-bold text-slate-900">{item.name}</h3>
      <p className={`mt-1 text-sm font-semibold ${HL[accent]}`}>{item.meta}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'Our Achievements | Semester College',
  description:
    "Celebrate Semester College's achievements — competition awards, WAEC and NECO results, alumni success stories, sports trophies, and academic recognitions."
};

export default function AchievementsPage() {
  return (
    <div className="overflow-x-clip">
      {/* 1. Page header */}
      <PageHeader title={achievementsPage.header.title} subtitle={achievementsPage.header.subtitle} />

      {/* 2. Competition awards — soft blue field */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <h2 className={headingClass}>
            <Highlight
              text={achievementsPage.competitions.heading}
              word={lastWord(achievementsPage.competitions.heading)}
              className={HL.blue}
            />
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.competitions.items.map((item, index) => (
              <AwardCard key={index} icon={Trophy} item={item} accent={CYCLE[index % CYCLE.length]} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WAEC / NECO results — white, colourful tinted stat cards */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              <Highlight
                text={achievementsPage.examResults.heading}
                word={lastWord(achievementsPage.examResults.heading)}
                className={HL.coral}
              />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{achievementsPage.examResults.intro}</p>
          </div>
          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            {achievementsPage.examResults.stats.map((stat, i) => {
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
          <p className="mt-8 text-xs font-medium text-slate-500">{achievementsPage.examResults.note}</p>
        </div>
      </section>

      {/* 4. Alumni success stories — quote cards on soft violet */}
      <section className="bg-tint-violet">
        <div className={`${containerClass} ${sectionPad}`}>
          <h2 className={headingClass}>
            <Highlight
              text={achievementsPage.alumni.heading}
              word={lastWord(achievementsPage.alumni.heading)}
              className={HL.violet}
            />
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievementsPage.alumni.items.map((item, index) => {
              const accent = CYCLE[index % CYCLE.length];
              const initials = item.name
                .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('');
              return (
                <figure key={index} className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft">
                  <Quote className={`h-9 w-9 ${HL[accent]}`} />
                  <blockquote className="mt-4 flex-1 text-base leading-7 text-slate-700">{item.story}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span className={`grid h-11 w-11 flex-none place-items-center rounded-full text-sm font-bold ${CHIP[accent]}`}>
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-500">{item.meta}</p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Sports trophies */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <h2 className={headingClass}>
            <Highlight
              text={achievementsPage.sports.heading}
              word={lastWord(achievementsPage.sports.heading)}
              className={HL.coral}
            />
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.sports.items.map((item, index) => (
              <AwardCard key={index} icon={Medal} item={item} accent={CYCLE[index % CYCLE.length]} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Academic recognitions — soft blue field */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <h2 className={headingClass}>
            <Highlight
              text={achievementsPage.academics.heading}
              word={lastWord(achievementsPage.academics.heading)}
              className={HL.sun}
            />
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.academics.items.map((item, index) => (
              <AwardCard
                key={index}
                icon={index % 2 === 0 ? Award : GraduationCap}
                item={item}
                accent={CYCLE[index % CYCLE.length]}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
