import Link from 'next/link';
import type { Metadata } from 'next';
import { Zap, Users, Building2, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Semester College | Welcome to Our Community',
  description: 'Semester College offers rigorous academics and character development from primary through post-secondary education. Learn about our programs, facilities, and admissions.'
};

const highlights = [
  {
    icon: Zap,
    title: 'Academic Excellence',
    description: 'Evidence-based teaching methods and personalized support for every learner.'
  },
  {
    icon: Users,
    title: 'Qualified Teachers',
    description: 'Passionate educators committed to fostering growth and critical thinking.'
  },
  {
    icon: Building2,
    title: 'Modern Facilities',
    description: 'Well-equipped classrooms, labs, and spaces designed for collaborative learning.'
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'A nurturing, secure community where every student thrives and belongs.'
  }
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="space-y-8 rounded-3xl bg-gradient-to-br from-primary/10 via-slate-50 to-accent/5 px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Welcome to</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Semester College
          </h1>
          <p className="text-lg font-semibold text-primary sm:text-xl">
            Nurturing Minds at Every Stage
          </p>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
            From primary through post-secondary education, we inspire curious learners to achieve their full potential in a safe, inclusive community.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 font-semibold text-white transition hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              Contact Us
            </Link>
            <Link
              href="/facilities"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 font-semibold text-slate-950 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              Explore Our Facilities
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="space-y-6 rounded-3xl bg-white p-10 shadow-sm">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-950">About Semester College</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            <span className="font-semibold">[EDIT: School intro paragraph here]</span> We combine rigorous academics with character development, fostering independent thinkers who are prepared for university and life. Our community values excellence, integrity, and mutual respect. <span className="font-semibold">[EDIT: Add a sentence about your unique mission]</span>
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-950">Why Choose Semester College?</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.title}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">{highlight.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{highlight.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="space-y-6 rounded-3xl bg-gradient-to-r from-primary to-slate-900 px-6 py-12 text-center text-white sm:px-10 lg:px-16">
        <h2 className="text-2xl font-bold sm:text-3xl">Ready to Join Our Community?</h2>
        <p className="mx-auto max-w-2xl text-base leading-7 text-white/90">
          Get in touch to learn more about admissions, campus tours, or any questions you may have.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-semibold text-primary transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          Contact Us Today
        </Link>
      </section>
    </>
  );
}
