export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl space-y-8 px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-white">Semester College</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">A welcoming learning community delivering strong academics, character development, and real-world experiences.</p>
          </div>

          <div className="md:col-span-2 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Contact</p>
              <p className="mt-3 text-slate-300">Address: [ADDRESS]</p>
              <p className="mt-2 text-slate-300">Phone: [PHONE]</p>
              <p className="mt-2 text-slate-300">Email: [EMAIL]</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Connect</p>
              <p className="mt-3 text-slate-300">Placeholder for social links, campus tours, or admission information.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-5 text-sm text-slate-500">
          © {new Date().getFullYear()} Semester College. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
