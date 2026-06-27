import type { Metadata } from 'next';
import { Trophy, Medal, Award, GraduationCap, type LucideIcon } from 'lucide-react';
import { achievementsPage } from '../../data/achievements';
import type { AwardItem } from '../../data/achievements';
import { Label, PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';

export const metadata: Metadata = {
  title: 'Our Achievements | Semester College',
  description:
    "Celebrate Semester College's achievements — competition awards, WAEC and NECO results, alumni success stories, sports trophies, and academic recognitions."
};

function AwardCard({ icon: Icon, item }: { icon: LucideIcon; item: AwardItem }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-base font-bold text-slate-900">{item.name}</h3>
      <p className="mt-1 text-sm font-semibold text-brand-700">{item.meta}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
    </div>
  );
}

export default function AchievementsPage() {
  return (
    <div>
      {/* 1. Page header */}
      <PageHeader title={achievementsPage.header.title} subtitle={achievementsPage.header.subtitle} />

      {/* 2. Competition awards */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Competitions</Label>
          <h2 className={`mt-4 ${headingClass}`}>{achievementsPage.competitions.heading}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.competitions.items.map((item, index) => (
              <AwardCard key={index} icon={Trophy} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WAEC / NECO results — gentle brand-tinted band, large blue numbers */}
      <section className="bg-brand-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Results</Label>
            <h2 className={`mt-4 ${headingClass}`}>{achievementsPage.examResults.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{achievementsPage.examResults.intro}</p>
          </div>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {achievementsPage.examResults.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-5xl font-extrabold tracking-tight text-brand-600">
                  {stat.value}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-slate-600">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs font-medium text-slate-500">{achievementsPage.examResults.note}</p>
        </div>
      </section>

      {/* 4. Alumni success stories */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Alumni</Label>
          <h2 className={`mt-4 ${headingClass}`}>{achievementsPage.alumni.heading}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievementsPage.alumni.items.map((item, index) => (
              <figure key={index} className="flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <blockquote className="flex-1 leading-7 text-slate-700">{item.story}</blockquote>
                <figcaption className="mt-5 border-t border-slate-200 pt-4">
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-brand-700">{item.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sports trophies */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Sport</Label>
          <h2 className={`mt-4 ${headingClass}`}>{achievementsPage.sports.heading}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.sports.items.map((item, index) => (
              <AwardCard key={index} icon={Medal} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Academic recognitions */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Academics</Label>
          <h2 className={`mt-4 ${headingClass}`}>{achievementsPage.academics.heading}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementsPage.academics.items.map((item, index) => (
              <AwardCard key={index} icon={index % 2 === 0 ? Award : GraduationCap} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
