import Image from 'next/image';
import type { Metadata } from 'next';
import { Play } from 'lucide-react';
import { galleryPage } from '../../data/gallery';
import { GalleryGrid } from '../../components/GalleryGrid';
import { PageHeader, container, sectionY, h2Class, leadClass } from '../../components/ui/kit';
import { Reveal } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'Gallery | Semester College',
  description:
    'Photo and video highlights from Semester College — graduation ceremonies, sports day, cultural day, excursions, classroom activities, and events.'
};

export default function GalleryPage() {
  return (
    <div className="overflow-x-clip">
      <PageHeader title={galleryPage.header.title} subtitle={galleryPage.header.subtitle} />

      {/* Photo categories */}
      <section className={`${container} ${sectionY}`}>
        <GalleryGrid categories={galleryPage.categories} />
      </section>

      {/* Video highlights */}
      <section className="bg-tint">
        <div className={`${container} ${sectionY}`}>
          <Reveal className="max-w-2xl">
            <h2 className={h2Class}>{galleryPage.videos.heading}</h2>
            <p className={`mt-5 ${leadClass}`}>{galleryPage.videos.intro}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {galleryPage.videos.items.map((video, i) => (
              <Reveal key={video.title} delay={i * 0.08}>
                <button
                  type="button"
                  aria-label={`Play video: ${video.title}`}
                  className="group relative block aspect-video w-full overflow-hidden rounded-[18px] shadow-[var(--shadow-e2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <Image
                    src={video.poster.src}
                    alt={video.poster.alt}
                    fill
                    sizes="(min-width:640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-ink/30 transition-colors group-hover:bg-ink/40" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-surface text-brand-700 shadow-[var(--shadow-e2)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-ink/55 p-4 text-left text-[0.9rem] font-semibold text-white">
                    {video.title}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
