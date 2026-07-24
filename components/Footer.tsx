import Link from 'next/link';
import type { Route } from 'next';
import { siteConfig, telHref } from '../data/siteConfig';

const explore: { label: string; href: Route }[] = [
  { label: 'About', href: '/about' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Enquire', href: '/contact' }
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <p className="font-display text-xl font-extrabold tracking-[-0.03em] text-ink">Semester College</p>
            <p className="mt-4 text-[0.95rem] leading-7 text-muted">
              An all-through school in Lagos — nurturing curious, confident learners from their first classroom to
              their final qualification.
            </p>
          </div>

          <nav aria-label="Explore">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-muted">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[0.95rem] text-body transition-colors hover:text-brand-700">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-muted">Contact</p>
            <div className="mt-4 space-y-2.5 text-[0.95rem] text-body">
              <p className="leading-7">{siteConfig.contact.address}</p>
              <p>
                <a href={telHref(siteConfig.contact.phone)} className="transition-colors hover:text-brand-700">
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-brand-700">
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
            <div className="mt-5 flex gap-4 text-[0.9rem] text-muted">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-700">
                Facebook
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-700">
                Instagram
              </a>
              <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-700">
                X
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-[0.85rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Semester College. All rights reserved.</p>
          <p>Learning for every stage of life.</p>
        </div>
      </div>
    </footer>
  );
}
