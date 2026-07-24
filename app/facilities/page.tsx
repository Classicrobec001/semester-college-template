import Image from 'next/image';
import type { Metadata } from 'next';
import { Play } from 'lucide-react';
import { facilitiesPage } from '../../data/facilities';
import { PageHeader, container, sectionY, h2Class, leadClass } from '../../components/ui/kit';
import { Reveal } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'Our Facilities | Semester College',
  description:
    "Explore Semester College's facilities — classrooms, science and ICT laboratories, library, sports facilities, school buses, playground, and boarding accommodation."
};

export default function FacilitiesPage() {
  return (
    <div className="overflow-x-clip">
      <PageHeader title={facilitiesPage.header.title} subtitle={facilitiesPage.header.subtitle} />

      {/* Facilities grid */}
      <section className={`${container} ${sectionY}`}>
        <Reveal className="max-w-2xl">
          <h2 className={h2Class}>{facilitiesPage.intro.heading}</h2>
        </Reveal>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {facilitiesPage.items.map((facility, i) => (
            <Reveal
              key={facility.title}
              delay={(i % 3) * 0.06}
              as="article"
              className="group overflow-hidden rounded-[18px] bg-surface shadow-[var(--shadow-e1)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-e2)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={facility.image.src}
                  alt={facility.image.alt}
                  fill
                  sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw"
                  className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[1.1rem] font-bold text-ink">{facility.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-body">{facility.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Video tour */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{facilitiesPage.videoTour.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{facilitiesPage.videoTour.caption}</p>
          </Reveal>
          <Reveal className="mt-10">
            <button
              type="button"
              aria-label="Play the Semester College campus tour video"
              className="group relative block aspect-video w-full overflow-hidden rounded-[22px] shadow-[var(--shadow-e2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Image
                src={facilitiesPage.videoTour.poster.src}
                alt={facilitiesPage.videoTour.poster.alt}
                fill
                sizes="(min-width:1280px) 1200px, 100vw"
                className="object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-ink/30 transition-colors group-hover:bg-ink/40" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-surface text-brand-700 shadow-[var(--shadow-e2)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
