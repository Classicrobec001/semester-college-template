const galleryItems = [
  { title: 'Classroom Learning', description: 'Students engaged in collaborative classroom activities.' },
  { title: 'Library Time', description: 'Quiet study and reading in our library.' },
  { title: 'Sports Day', description: 'Teamwork and energy at school sports events.' },
  { title: 'School Celebration', description: 'Cultural performances and community gatherings.' }
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-950">Gallery</h1>
          <p className="mt-4 text-slate-600 leading-8">A snapshot of school life, activities, and events.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="h-40 rounded-3xl bg-slate-200" />
              <h2 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-2 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
