/**
 * Shared core values for Semester College.
 *
 * Single source of truth — rendered on BOTH the homepage and the About page so
 * the values always stay consistent. Edit the wording here once.
 *
 * `icon` values are string keys mapped to Lucide icons in
 * components/ui/IconCard.tsx.
 */

import type { IconKey } from '../components/ui/IconCard';

export interface CardItem {
  icon: IconKey;
  title: string;
  description: string;
}

export const coreValues: CardItem[] = [
  {
    icon: 'shield',
    title: 'Integrity',
    description:
      'We do the right thing even when no one is watching, holding ourselves to high standards of honesty and respect.'
  },
  {
    icon: 'award',
    title: 'Excellence',
    description:
      'We set ambitious goals and support every student to reach them, celebrating effort and progress as much as results.'
  },
  {
    icon: 'users',
    title: 'Community',
    description:
      'We are a close, inclusive family of students, parents, and staff who look out for one another at every stage.'
  },
  {
    icon: 'lightbulb',
    title: 'Curiosity',
    description:
      'We nurture a lifelong love of learning, encouraging students to ask questions, explore ideas, and think for themselves.'
  }
];
