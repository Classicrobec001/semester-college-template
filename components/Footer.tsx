import { siteConfig, telHref } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 shadow-sm">
      <div className="mx-auto max-w-7xl space-y-8 px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-slate-950">{siteConfig.name}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              A welcoming learning community delivering strong academics, character development, and
              real-world experiences from primary through post-secondary.
            </p>
          </div>

          <div className="md:col-span-2 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Contact</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>{siteConfig.contact.address}</p>
                <p>
                  <a href={telHref(siteConfig.contact.phone)} className="transition hover:text-brand-600">
                    {siteConfig.contact.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-brand-600">
                    {siteConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Connect</p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600">
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-600">
                  Facebook
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-600">
                  Instagram
                </a>
                <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-600">
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
