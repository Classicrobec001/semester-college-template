'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryCategory } from '../data/gallery';

interface GalleryGridProps {
  categories: GalleryCategory[];
}

export function GalleryGrid({ categories }: GalleryGridProps) {
  const [selected, setSelected] = useState<string>('all');

  const filters = [{ key: 'all', name: 'All' }, ...categories.map((c) => ({ key: c.key, name: c.name }))];
  const shown = selected === 'all' ? categories : categories.filter((c) => c.key === selected);

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {filters.map((filter) => {
          const active = selected === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(filter.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 ${
                active
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700'
              }`}
            >
              {filter.name}
            </button>
          );
        })}
      </div>

      {/* Category sections */}
      <div className="mt-12 space-y-14">
        {shown.map((category) => (
          <section key={category.key} aria-labelledby={`cat-${category.key}`}>
            <h2
              id={`cat-${category.key}`}
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {category.name}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {category.images.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-2 top-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                    Placeholder
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
