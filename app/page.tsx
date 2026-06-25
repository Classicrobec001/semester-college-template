import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { Zap, Users, Building2, Shield, ArrowRight, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';

// Homepage-scoped display font. Applied via `display.variable` on the page
// wrapper so every other route stays on Inter (see globals.css --font-display).
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Semester College | Welcome to Our Community',
  description:
    'Semester College offers rigorous academics and character development from primary through post-secondary education. Learn about our programs, facilities, and admissions.'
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
    <div className={`${display.variable}`}>
      {/* ===================================================================
          Hero
          IMAGE SWAP: hero photo → a real Semester College photo (students on
          campus / in class, landscape-to-portrait crop). Replace the
          `src` below with the Cloudinary URL. Keep the descriptive `alt`.
      ==================================================================== */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        {/* Layered background: soft brand glow + faint dot grid (no stripes) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[42rem] w-[42rem] rounded-full bg-brand-200/45 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(oklch(0.548_0.224_263/0.06)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-28">
          {/* Copy */}
          <div className="hero-rise min-w-0 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-brand-700 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              Welcome to
            </span>

            <h1 className="font-display mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight text-slate-950 [text-wrap:balance]">
              Semester College
            </h1>

            <p className="mt-4 text-xl font-bold text-brand-700 sm:text-2xl">
              Nurturing Minds at Every Stage
            </p>
            <p className="mt-3 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              From primary through post-secondary education, we inspire curious learners to achieve
              their full potential in a safe, inclusive community.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-8 py-4 font-semibold text-white shadow-[var(--shadow-brand)] transition duration-200 hover:bg-brand-700 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/facilities"
                className="inline-flex items-center justify-center rounded-xl border-2 border-brand-200 bg-white px-8 py-4 font-semibold text-brand-700 transition duration-200 hover:border-brand-300 hover:bg-brand-50 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                Explore Our Facilities
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="hero-rise relative min-w-0" style={{ animationDelay: '120ms' }}>
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-300/50 to-accent-400/40 blur-2xl"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl ring-1 ring-brand-900/10 shadow-[var(--shadow-brand)]">
              <Image
                src="https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1400&q=80"
                alt="Semester College students collaborating and smiling together during a lesson"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Floating credential pill (copy derived from hero content) */}
            <div className="float-soft absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg ring-1 ring-brand-900/5 backdrop-blur sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-tight text-slate-900">
                Primary → Post-secondary
                <span className="block text-xs font-medium text-slate-500">All ages welcome</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          About / Welcome
          IMAGE SWAP: campus photo → a real Semester College building or
          campus exterior. Replace `src` with the Cloudinary URL.
      ==================================================================== */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-last min-w-0 lg:order-first">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-brand-900/10 shadow-[var(--shadow-brand)]">
              <Image
                src="https://images.unsplash.com/photo-1774600787271-86f8f714c410?auto=format&fit=crop&w=1200&q=80"
                alt="The modern Semester College campus building with a glass entrance"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0">
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl [text-wrap:balance]">
              About Semester College
            </h2>
            <p className="mt-6 max-w-[60ch] text-lg leading-8 text-slate-600 [text-wrap:pretty]">
              <span className="font-semibold text-brand-700">[EDIT: School intro paragraph here]</span>{' '}
              We combine rigorous academics with character development, fostering independent thinkers
              who are prepared for university and life. Our community values excellence, integrity, and
              mutual respect.{' '}
              <span className="font-semibold text-brand-700">
                [EDIT: Add a sentence about your unique mission]
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          Highlights
      ==================================================================== */}
      <section className="bg-brand-50/60 px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="font-display max-w-2xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl [text-wrap:balance]">
              Why Choose Semester College?
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Reveal
                  key={highlight.title}
                  delay={index * 90}
                  className="group flex flex-col gap-5 rounded-2xl border border-brand-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{highlight.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          Call to action
      ==================================================================== */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-950/30 blur-3xl"
        />
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            Ready to Join Our Community?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-brand-100">
            Get in touch to learn more about admissions, campus tours, or any questions you may have.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-brand-700 shadow-lg transition duration-200 hover:bg-brand-50 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
