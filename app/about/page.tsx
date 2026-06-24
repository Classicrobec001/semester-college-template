import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Semester College | Our History, Mission & Leadership',
  description: 'Learn about Semester College\'s history, mission, vision, and leadership team dedicated to excellence in education from primary through post-secondary.'
};

const leadershipTeam = [
  {
    name: '[LEADER NAME 1]',
    role: 'Principal',
    bio: '[Brief bio and educational background]'
  },
  {
    name: '[LEADER NAME 2]',
    role: 'Vice Principal',
    bio: '[Brief bio and educational background]'
  },
  {
    name: '[LEADER NAME 3]',
    role: 'Head of Academics',
    bio: '[Brief bio and educational background]'
  }
];

export default function AboutPage() {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            About Semester College
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Our story, values, and commitment to educational excellence
          </p>
        </div>
      </section>

      {/* Our History */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">Our History</h2>
          <div className="space-y-4 text-lg leading-8 text-slate-600">
            <p>
              <span className="font-semibold text-blue-600">[EDIT: Opening paragraph about school founding and early years]</span> We were established with a vision to create an institution that combines rigorous academics with character development. Over the decades, we have grown to serve families across all age groups, from primary through post-secondary education.
            </p>
            <p>
              <span className="font-semibold text-blue-600">[EDIT: Paragraph about growth, milestones, and key achievements]</span> Today, Semester College stands as a beacon of educational excellence in the community, known for our dedicated faculty, modern facilities, and commitment to nurturing lifelong learners.
            </p>
            <p>
              <span className="font-semibold text-blue-600">[EDIT: Optional third paragraph about future vision or current impact]</span>
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">Our Mission & Vision</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Mission Card */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                <span className="text-xl font-bold text-blue-600">M</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-950">Our Mission</h3>
              <p className="text-base leading-8 text-slate-600">
                <span className="font-semibold text-blue-600">[EDIT: Mission statement — what we do and why]</span> To provide an inclusive, rigorous educational environment that develops critical thinkers, compassionate leaders, and engaged citizens prepared for university, careers, and meaningful lives.
              </p>
            </div>

            {/* Vision Card */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                <span className="text-xl font-bold text-blue-600">V</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-950">Our Vision</h3>
              <p className="text-base leading-8 text-slate-600">
                <span className="font-semibold text-blue-600">[EDIT: Vision statement — what we aspire to be]</span> To be a leading educational institution recognized for excellence in academics, character development, and innovation; a community where every student discovers their potential and contributes meaningfully to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">Our Leadership</h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadershipTeam.map((leader, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-8 shadow-sm transition hover:shadow-md"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-600">
                  <span className="text-2xl font-bold text-white">
                    {leader.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">{leader.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-blue-600">{leader.role}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

