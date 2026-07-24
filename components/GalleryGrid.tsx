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
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter gallery by category">
        {filters.map((filter) => {
          const active = selected === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(filter.key)}
              className={`rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                active
                  ? 'bg-ink text-white'
                  : 'bg-surface text-body ring-1 ring-line hover:text-ink hover:ring-brand-300'
              }`}
            >
              {filter.name}
            </button>
          );
        })}
      </div>

      {/* Category sections */}
      <div className="mt-12 space-y-16">
        {shown.map((category) => (
          <section key={category.key} aria-labelledby={`cat-${category.key}`}>
            <h3
              id={`cat-${category.key}`}
              className="font-display text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink"
            >
              {category.name}
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {category.images.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-[4/3] overflow-hidden rounded-[14px] bg-surface-2 shadow-[var(--shadow-e1)]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
