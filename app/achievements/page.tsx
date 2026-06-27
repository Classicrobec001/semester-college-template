import type { Metadata } from 'next';
import { Trophy, Medal, Award, GraduationCap, type LucideIcon } from 'lucide-react';
import { achievementsPage } from '../../data/achievements';
import type { AwardItem } from '../../data/achievements';

export const metadata: Metadata = {
  title: 'Our Achievements | Semester College',
  description:
    "Celebrate Semester College's achievements — competition awards, WAEC and NECO results, alumni success stories, sports trophies, and academic recognitions."
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
  );
}

function AwardCard({ icon: Icon, item }: { icon: LucideIcon; item: AwardItem }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{item.name}</h3>
      <p className="mt-1 text-sm font-semibold text-brand-700">{item.meta}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
    </div>
  );
}

export default function AchievementsPage() {
  return (
    <div>
      {/* 1. Page header */}
      <section className="bg-brand-50">
        <div className={`${containerClass} py-16 text-center lg:py-20`}>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {achievementsPage.header.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {achievementsPage.header.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Competition awards */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={achievementsPage.competitions.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.competitions.items.map((item) => (
              <AwardCard key={item.name} icon={Trophy} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WAEC / NECO results */}
      <section className="bg-brand-700 text-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {achievementsPage.examResults.heading}
            </h2>
            <p className="mt-3 leading-7 text-brand-100">{achievementsPage.examResults.intro}</p>
          </div>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3">
            {achievementsPage.examResults.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-4xl font-extrabold tracking-tight">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-6 text-brand-100">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs font-medium text-brand-200">{achievementsPage.examResults.note}</p>
        </div>
      </section>

      {/* 4. Alumni success stories (placeholder cards) */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={achievementsPage.alumni.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievementsPage.alumni.items.map((item, index) => (
              <figure
                key={index}
                className="flex flex-col rounded-xl border border-dashed border-amber-300 bg-amber-50/40 p-6"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
                  Placeholder
                </span>
                <blockquote className="mt-4 flex-1 text-slate-700">{item.story}</blockquote>
                <figcaption className="mt-4">
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sports trophies */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={achievementsPage.sports.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.sports.items.map((item) => (
              <AwardCard key={item.name} icon={Medal} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Academic recognitions */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <SectionHeading title={achievementsPage.academics.heading} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.academics.items.map((item, index) => (
              <AwardCard key={item.name} icon={index % 2 === 0 ? Award : GraduationCap} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
