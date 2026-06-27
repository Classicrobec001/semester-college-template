import {
  Shield,
  Award,
  Users,
  Lightbulb,
  Route,
  GraduationCap,
  Sparkles,
  FlaskConical,
  BookOpen,
  Dumbbell,
  Palette,
  type LucideIcon
} from 'lucide-react';

// Maps the string icon keys used in the data files to Lucide components.
// `IconKey` gives data files a compile-time check that an icon name is valid.
export const ICONS = {
  shield: Shield,
  award: Award,
  users: Users,
  lightbulb: Lightbulb,
  route: Route,
  'graduation-cap': GraduationCap,
  sparkles: Sparkles,
  'flask-conical': FlaskConical,
  'book-open': BookOpen,
  dumbbell: Dumbbell,
  palette: Palette
} satisfies Record<string, LucideIcon>;

/** Valid icon names accepted by the data files. */
export type IconKey = keyof typeof ICONS;

interface IconCardProps {
  icon: IconKey;
  title: string;
  description: string;
}

/** Shared airy icon + title + description block (matches the homepage values). */
export function IconCard({ icon, title, description }: IconCardProps) {
  const Icon = ICONS[icon] ?? Sparkles;
  return (
    <div>
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
