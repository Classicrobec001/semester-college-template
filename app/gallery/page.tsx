import type { Metadata } from 'next';
import { Image as ImageIcon } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gallery | Semester College',
  description: 'Explore photo and video highlights from Semester College — classrooms, events, sports, and campus life.'
};

const galleryItems = Array.from({ length: 9 }, (_, idx) => ({
  id: idx + 1,
  title: `[EDIT: Photo/Video Title ${idx + 1}]`,
  category: '[EDIT: Category e.g. Sports, Events, Campus]'
}));

export default function GalleryPage() {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Gallery
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Photos and videos from our campus, events, and student life
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer overflow-hidden rounded-2xl bg-slate-100 transition hover:shadow-lg hover:-translate-y-1"
              >
                {/* Image Placeholder */}
                <div className="relative aspect-square flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100">
                  <ImageIcon className="h-12 w-12 text-slate-400" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-200">
                      {item.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
