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

/** Restrained icon + title + description block — ink chip on a neutral surface. */
export function IconCard({ icon, title, description }: IconCardProps) {
  const Icon = ICONS[icon] ?? Sparkles;
  return (
    <div>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-6 text-[1.15rem] font-bold text-ink">{title}</h3>
      <p className="mt-2.5 text-[0.95rem] leading-7 text-body">{description}</p>
    </div>
  );
}
