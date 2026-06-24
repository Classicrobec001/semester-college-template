const achievements = [
  { title: 'Academic Excellence', detail: 'Top exam results and strong university placements.' },
  { title: 'Sports Championships', detail: 'Multiple inter-school trophies in football and athletics.' },
  { title: 'Arts & Culture', detail: 'Award-winning performances, exhibitions, and debate teams.' }
];

export default function AchievementsPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-950">Achievements</h1>
          <p className="mt-4 text-slate-600 leading-8">Celebrating the achievements of our students and school community across academics, sports, and the arts.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((achievement) => (
            <div key={achievement.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-950">{achievement.title}</h2>
              <p className="mt-3 text-slate-600 leading-7">{achievement.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
