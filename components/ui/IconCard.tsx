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
export const ICONS: Record<string, LucideIcon> = {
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
};

interface IconCardProps {
  icon: string;
  title: string;
  description: string;
}

/** Shared icon + title + description card, used on the homepage and About page. */
export function IconCard({ icon, title, description }: IconCardProps) {
  const Icon = ICONS[icon] ?? Sparkles;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
