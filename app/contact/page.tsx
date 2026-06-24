export default function ContactPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-4xl space-y-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-950">Contact Us</h1>
          <p className="mt-4 text-slate-600 leading-8">Reach out with questions about admissions, tours, or school programs.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Address</p>
              <p className="mt-2 text-slate-700">123 Main Street, City, Country</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Phone</p>
              <p className="mt-2 text-slate-700">(123) 456-7890</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Email</p>
              <p className="mt-2 text-slate-700">info@branmart.school</p>
            </div>
          </div>

          <form className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Name</label>
              <input className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" type="text" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" type="email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Message</label>
              <textarea className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" rows={5} />
            </div>
            <button className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-white transition hover:bg-slate-900" type="button">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
