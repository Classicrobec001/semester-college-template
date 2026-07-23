import Image from 'next/image';
import type { Metadata } from 'next';
import { Play } from 'lucide-react';
import { galleryPage } from '../../data/gallery';
import { GalleryGrid } from '../../components/GalleryGrid';
import { PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';
import { Highlight, HL, lastWord } from '../../components/ui/theme';

export const metadata: Metadata = {
  title: 'Gallery | Semester College',
  description:
    'Photo and video highlights from Semester College — graduation ceremonies, sports day, cultural day, excursions, classroom activities, and events.'
};

export default function GalleryPage() {
  return (
    <div className="overflow-x-clip">
      {/* Page header */}
      <PageHeader title={galleryPage.header.title} subtitle={galleryPage.header.subtitle} />

      {/* Filterable photo categories */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <h2 className={`mb-10 ${headingClass}`}>
            <Highlight text="Explore the gallery" word="gallery" className={HL.blue} />
          </h2>
          <GalleryGrid categories={galleryPage.categories} />
        </div>
      </section>

      {/* Video highlights — finished posters with play buttons */}
      <section className="bg-tint-violet">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              <Highlight
                text={galleryPage.videos.heading}
                word={lastWord(galleryPage.videos.heading)}
                className={HL.violet}
              />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{galleryPage.videos.intro}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {galleryPage.videos.items.map((video) => (
              <button
                key={video.title}
                type="button"
                aria-label={`Play video: ${video.title}`}
                className="group relative block aspect-video w-full overflow-hidden rounded-[2rem] shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                <Image
                  src={video.poster.src}
                  alt={video.poster.alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-slate-950/35 transition group-hover:bg-slate-950/45" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </span>
                <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/70 to-transparent p-4 text-left text-sm font-semibold text-white">
                  {video.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
