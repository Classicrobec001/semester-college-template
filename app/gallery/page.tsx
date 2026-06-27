import type { Metadata } from 'next';
import { galleryPage } from '../../data/gallery';
import { GalleryGrid } from '../../components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Gallery | Semester College',
  description:
    'Photo and video highlights from Semester College — graduation ceremonies, sports day, cultural day, excursions, classroom activities, and events.'
};

const containerClass = 'mx-auto max-w-7xl px-6 sm:px-10 lg:px-12';

export default function GalleryPage() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-brand-50">
        <div className={`${containerClass} py-16 text-center lg:py-20`}>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {galleryPage.header.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {galleryPage.header.subtitle}
          </p>
        </div>
      </section>

      {/* Filterable photo categories */}
      <section className="bg-white">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <GalleryGrid categories={galleryPage.categories} />
        </div>
      </section>

      {/* Video highlights — clearly-marked placeholders for real embeds later */}
      <section className="bg-slate-50">
        <div className={`${containerClass} py-16 lg:py-20`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {galleryPage.videos.heading}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {Array.from({ length: galleryPage.videos.count }).map((_, index) => (
              <div
                key={index}
                className="flex aspect-video items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white"
              >
                <span className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  {galleryPage.videos.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
