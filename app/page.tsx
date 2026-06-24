import Link from 'next/link';

const features = [
  {
    title: 'About',
    description: 'Discover our history, mission, vision and leadership.',
    href: '/about'
  },
  {
    title: 'Facilities',
    description: 'See our classrooms, labs, sports facilities and library.',
    href: '/facilities'
  },
  {
    title: 'Achievements',
    description: 'Explore awards, results and community recognition.',
    href: '/achievements'
  },
  {
    title: 'Gallery',
    description: 'View photos and videos of school life and events.',
    href: '/gallery'
  },
  {
    title: 'Contact',
    description: 'Find our address and send us a message quickly.',
    href: '/contact'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-20">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <div className="space-y-8">
            <div className="space-y-4 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Welcome to Branmart School</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                A place where growth, learning, and values thrive.
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Explore our history, facilities, achievements, student life, and contact details. Designed to help parents, students, and community members learn what makes our school special.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {features.map((feature) => (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <h2 className="text-xl font-semibold text-slate-950">{feature.title}</h2>
                  <p className="mt-2 text-slate-600">{feature.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
