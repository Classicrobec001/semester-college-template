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
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-4xl space-y-8 text-center">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Welcome to
            </p>
            <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Semester College
            </h1>
          </div>

          <div className="space-y-2">
            <p className="text-xl font-bold text-blue-600 sm:text-2xl">
              Nurturing Minds at Every Stage
            </p>
            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              From primary through post-secondary education, we inspire curious learners to achieve their full potential in a safe, inclusive community.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Contact Us
            </Link>
            <Link
              href="/facilities"
              className="inline-flex items-center justify-center rounded-lg border-2 border-blue-600 bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Explore Our Facilities
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">About Semester College</h2>
          <p className="text-lg leading-8 text-slate-600">
            <span className="font-semibold text-blue-600">[EDIT: School intro paragraph here]</span> We combine rigorous academics with character development, fostering independent thinkers who are prepared for university and life. Our community values excellence, integrity, and mutual respect. <span className="font-semibold text-blue-600">[EDIT: Add a sentence about your unique mission]</span>
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">Why Choose Semester College?</h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={highlight.title}
                  className="group flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 transition duration-300 group-hover:bg-blue-600">
                    <Icon className="h-8 w-8 text-blue-600 transition duration-300 group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950">{highlight.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{highlight.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-16 text-center sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-4xl font-black text-white sm:text-5xl">Ready to Join Our Community?</h2>
          <p className="text-lg leading-8 text-blue-100">
            Get in touch to learn more about admissions, campus tours, or any questions you may have.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
