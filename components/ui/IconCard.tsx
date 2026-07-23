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
import { type Accent, CHIP } from './theme';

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
  /** Accent colour for the icon chip — cycle CYCLE[i] across a grid. */
  accent?: Accent;
}

/** Shared energetic card: coloured icon chip + title + description (homepage values style). */
export function IconCard({ icon, title, description, accent = 'blue' }: IconCardProps) {
  const Icon = ICONS[icon] ?? Sparkles;
  return (
    <div className="rounded-3xl bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-card">
      <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${CHIP[accent]}`}>
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
