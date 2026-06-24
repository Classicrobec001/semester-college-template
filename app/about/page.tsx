export default function AboutPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-5xl space-y-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-950">About Us</h1>
          <p className="mt-4 text-slate-600 leading-8">
            Branmart School is committed to nurturing young learners through a balanced academic and extracurricular program. Our mission is to develop confident, curious, and compassionate students who are ready for success.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">Mission</h2>
            <p className="mt-3 text-slate-600 leading-7">To inspire every child to learn, grow, and achieve through excellent teaching, safe facilities, and community values.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">Vision</h2>
            <p className="mt-3 text-slate-600 leading-7">To be a vibrant, inclusive school that prepares students for a changing world while honoring tradition and character.</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">Leadership</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-lg font-semibold text-slate-950">Dr. Jane Doe</p>
              <p className="mt-2 text-slate-600">Principal</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-lg font-semibold text-slate-950">Mr. Samuel Brown</p>
              <p className="mt-2 text-slate-600">Director of Curriculum</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
