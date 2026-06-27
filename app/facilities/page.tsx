import Image from 'next/image';
import type { Metadata } from 'next';
import { Play } from 'lucide-react';
import { facilitiesPage } from '../../data/facilities';
import { Label, PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';

export const metadata: Metadata = {
  title: 'Our Facilities | Semester College',
  description:
    "Explore Semester College's facilities — classrooms, science and ICT laboratories, library, sports facilities, school buses, playground, and boarding accommodation."
};

export default function FacilitiesPage() {
  return (
    <div>
      {/* 1. Page header */}
      <PageHeader title={facilitiesPage.header.title} subtitle={facilitiesPage.header.subtitle} />

      {/* 2. Facilities grid — image-forward cards */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <Label>Campus &amp; facilities</Label>
          <h2 className={`mt-4 ${headingClass}`}>{facilitiesPage.intro.heading}</h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {facilitiesPage.items.map((facility) => (
              <article
                key={facility.title}
                className="group overflow-hidden rounded-2xl ring-1 ring-slate-200 transition hover:ring-slate-300"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                  <Image
                    src={facility.image.src}
                    alt={facility.image.alt}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{facility.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{facility.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Video tour */}
      <section className="bg-slate-50">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <Label>Video tour</Label>
            <h2 className={`mt-4 ${headingClass}`}>{facilitiesPage.videoTour.heading}</h2>
            <p className="mt-4 leading-7 text-slate-600">{facilitiesPage.videoTour.caption}</p>
          </div>

          <button
            type="button"
            aria-label="Play the Semester College campus tour video"
            className="group relative mt-10 block aspect-video w-full overflow-hidden rounded-2xl ring-1 ring-slate-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            <Image
              src={facilitiesPage.videoTour.poster.src}
              alt={facilitiesPage.videoTour.poster.alt}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-slate-950/35 transition group-hover:bg-slate-950/45" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition group-hover:scale-105">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
