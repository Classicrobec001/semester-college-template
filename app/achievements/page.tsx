import type { Metadata } from 'next';
import { Trophy, Medal, Award, GraduationCap, type LucideIcon } from 'lucide-react';
import { achievementsPage } from '../../data/achievements';
import type { AwardItem } from '../../data/achievements';
import { PageHeader, container, sectionY, h2Class, leadClass } from '../../components/ui/kit';
import { Reveal } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'Our Achievements | Semester College',
  description:
    "Celebrate Semester College's achievements — competition awards, WAEC and NECO results, alumni success stories, sports trophies, and academic recognitions."
};

function AwardCard({ icon: Icon, item }: { icon: LucideIcon; item: AwardItem }) {
  return (
    <div className="h-full rounded-2xl bg-surface p-6 shadow-[var(--shadow-e1)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-e2)]">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-[1rem] font-bold text-ink">{item.name}</h3>
      <p className="mt-1 text-[0.85rem] font-semibold text-brand-700">{item.meta}</p>
      <p className="mt-2 text-[0.9rem] leading-6 text-body">{item.description}</p>
    </div>
  );
}

function AwardGrid({ icon, items }: { icon: (i: number) => LucideIcon; items: AwardItem[] }) {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={i} delay={(i % 4) * 0.05}>
          <AwardCard icon={icon(i)} item={item} />
        </Reveal>
      ))}
    </div>
  );
}

export default function AchievementsPage() {
  return (
    <div className="overflow-x-clip">
      <PageHeader title={achievementsPage.header.title} subtitle={achievementsPage.header.subtitle} />

      {/* Competition awards */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{achievementsPage.competitions.heading}</h2>
        </Reveal>
        <AwardGrid icon={() => Trophy} items={achievementsPage.competitions.items} />
      </section>

      {/* Exam results — quiet stat band */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{achievementsPage.examResults.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{achievementsPage.examResults.intro}</p>
          </Reveal>
          <dl className="mt-14 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-8">
            {achievementsPage.examResults.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.06}
                as="div"
                className="sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-line sm:[&:not(:first-child)]:pl-8"
              >
                <dt className="font-display text-[clamp(2.6rem,4.5vw,3.6rem)] font-extrabold leading-none tracking-[-0.02em] text-ink">
                  {stat.value}
                </dt>
                <dd className="mt-3 text-[0.95rem] leading-6 text-body">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-8 text-[0.8rem] text-muted">{achievementsPage.examResults.note}</p>
        </div>
      </section>

      {/* Alumni */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{achievementsPage.alumni.heading}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {achievementsPage.alumni.items.map((item, i) => {
            const initials = item.name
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
                <blockquote className="flex-1 text-[1.0625rem] leading-[1.65] text-ink [text-wrap:pretty]">
                  “{item.story}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-surface-2 text-[0.8rem] font-semibold text-brand-700">
                    {initials}
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-bold text-ink">{item.name}</p>
                    <p className="text-[0.85rem] text-muted">{item.meta}</p>
                  </div>
                </figcaption>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Sports */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{achievementsPage.sports.heading}</h2>
          </Reveal>
          <AwardGrid icon={() => Medal} items={achievementsPage.sports.items} />
        </div>
      </section>

      {/* Academics */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{achievementsPage.academics.heading}</h2>
        </Reveal>
        <AwardGrid icon={(i) => (i % 2 === 0 ? Award : GraduationCap)} items={achievementsPage.academics.items} />
      </section>
    </div>
  );
}
