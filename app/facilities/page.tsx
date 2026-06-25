import Image from 'next/image';
import type { Metadata } from 'next';
import { facilitiesPage } from '../../data/facilities';

export const metadata: Metadata = {
  title: 'Our Facilities | Semester College',
  description:
    "Explore Semester College's facilities — classrooms, science and ICT laboratories, library, sports facilities, school buses, playground, and boarding accommodation."
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';

export default function FacilitiesPage() {
  return (
    <div>
      {/* 1. Page header */}
      <section className="bg-brand-50">
        <div className={`${containerClass} py-16 text-center lg:py-20`}>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {facilitiesPage.header.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {facilitiesPage.header.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Facilities grid (image-forward cards) */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {facilitiesPage.intro.heading}
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {facilitiesPage.items.map((facility) => (
              <article
                key={facility.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Placeholder stock photo — swap for a real photo via Cloudinary */}
                <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                  <Image
                    src={facility.image.src}
                    alt={facility.image.alt}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
                    Placeholder
                  </span>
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

      {/* 3. Video tour — clearly-marked placeholder for real embeds later */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {facilitiesPage.videoTour.heading}
          </h2>
          <div className="mt-8 flex aspect-video w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white">
            <span className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              {facilitiesPage.videoTour.note}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
