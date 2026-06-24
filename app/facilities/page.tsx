import type { Metadata } from 'next';
import { BookOpen, Beaker, LibrarySquare, Trophy, Monitor, UtensilsCrossed } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Facilities | Semester College',
  description: 'Explore Semester College\'s modern, well-equipped facilities including classrooms, science labs, library, sports facilities, computer lab, and cafeteria.'
};

const facilities = [
  {
    icon: BookOpen,
    title: 'Modern Classrooms',
    description: '[EDIT: Description of classroom features, learning environment, and technology integration]'
  },
  {
    icon: Beaker,
    title: 'Science Labs',
    description: '[EDIT: Description of lab equipment, subjects covered, and hands-on learning opportunities]'
  },
  {
    icon: LibrarySquare,
    title: 'Library',
    description: '[EDIT: Description of library resources, collection size, digital access, and study spaces]'
  },
  {
    icon: Trophy,
    title: 'Sports Facilities',
    description: '[EDIT: Description of sports equipment, courts, fields, and athletic programs offered]'
  },
  {
    icon: Monitor,
    title: 'Computer Lab',
    description: '[EDIT: Description of computer equipment, software, internet access, and digital learning]'
  },
  {
    icon: UtensilsCrossed,
    title: 'Cafeteria',
    description: '[EDIT: Description of meal options, dietary accommodations, and dining experience]'
  }
];

export default function FacilitiesPage() {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Our Facilities
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Modern spaces designed to inspire learning and growth
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.title}
                  className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-6 shadow-sm transition hover:shadow-md"
                >
                  {/* Image Placeholder */}
                  <div className="relative h-40 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border-2 border-dashed border-blue-200">
                    <span className="text-sm font-semibold text-blue-600">[Photo will go here]</span>
                  </div>

                  {/* Icon and Title */}
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-950">{facility.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-6 text-slate-600">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
