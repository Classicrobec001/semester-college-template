import { siteConfig, telHref } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl space-y-8 px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-white">{siteConfig.name}</p>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              A welcoming learning community delivering strong academics, character development, and
              real-world experiences from primary through post-secondary.
            </p>
          </div>

          <div className="md:col-span-2 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-slate-300">Contact</p>
              <div className="mt-4 space-y-2 text-sm text-slate-400">
                <p>{siteConfig.contact.address}</p>
                <p>
                  <a href={telHref(siteConfig.contact.phone)} className="transition hover:text-white">
                    {siteConfig.contact.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-white">
                    {siteConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-slate-300">Connect</p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  Facebook
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  Instagram
                </a>
                <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
