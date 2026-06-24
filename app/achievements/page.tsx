import type { Metadata } from 'next';
import { Award, Target, Zap, Users, BookOpen, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Achievements | Semester College',
  description: 'Celebrate Semester College\'s awards, recognitions, and accomplishments across academics, sports, arts, and community engagement.'
};

const achievements = [
  {
    icon: Award,
    title: '[AWARD NAME 1]',
    year: '[2024]',
    description: '[Brief description of this achievement or award]'
  },
  {
    icon: Target,
    title: '[AWARD NAME 2]',
    year: '[2023]',
    description: '[Brief description of this achievement or award]'
  },
  {
    icon: Zap,
    title: '[AWARD NAME 3]',
    year: '[2023]',
    description: '[Brief description of this achievement or award]'
  },
  {
    icon: Users,
    title: '[AWARD NAME 4]',
    year: '[2022]',
    description: '[Brief description of this achievement or award]'
  },
  {
    icon: BookOpen,
    title: '[AWARD NAME 5]',
    year: '[2022]',
    description: '[Brief description of this achievement or award]'
  },
  {
    icon: Star,
    title: '[AWARD NAME 6]',
    year: '[2021]',
    description: '[Brief description of this achievement or award]'
  }
];

export default function AchievementsPage() {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Our Achievements
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Celebrating excellence across academics, sports, arts, and community
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-white px-6 py-12 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-4xl font-black text-blue-600 sm:text-5xl">
                [STAT]
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-600">
                [EDIT: Label e.g. "Years of Excellence"]
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-blue-600 sm:text-5xl">
                [STAT]
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-600">
                [EDIT: Label e.g. "Awards Won"]
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-blue-600 sm:text-5xl">
                [STAT]
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-600">
                [EDIT: Label e.g. "Happy Graduates"]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement, idx) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md hover:-translate-y-1"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-slate-950">
                      {achievement.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600">
                      {achievement.year}
                    </p>
                  </div>

                  <p className="text-sm leading-6 text-slate-600">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
