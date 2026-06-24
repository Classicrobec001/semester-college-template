const facilities = [
  { name: 'Modern Classrooms', description: 'Bright, technology-ready classrooms designed for active learning.' },
  { name: 'Science Labs', description: 'Fully equipped labs for biology, chemistry, and physics exploration.' },
  { name: 'Library', description: 'A resource-rich library with reading spaces and digital learning tools.' },
  { name: 'Sports Facilities', description: 'Outdoor fields, indoor gym, and courts for team sports and fitness.' }
];

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-950">Facilities</h1>
          <p className="mt-4 text-slate-600 leading-8">Our campus offers safe, modern facilities that support learning, sports, and student wellbeing.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {facilities.map((facility) => (
            <div key={facility.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-950">{facility.name}</h2>
              <p className="mt-3 text-slate-600 leading-7">{facility.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
