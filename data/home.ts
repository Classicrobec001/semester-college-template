/**
 * Homepage content for Semester College.
 *
 * This is the single place to edit the wording on the homepage. Each key maps
 * to a section on the page (top to bottom). Sections 1–6 contain real, usable
 * placeholder copy you can refine. Sections 7–8 (testimonials, news) are
 * intentionally marked as PLACEHOLDERS and must be replaced with real content
 * before launch.
 *
 * `icon` values are string keys mapped to Lucide icons in app/page.tsx
 * (see the ICONS map there). Contact details live in data/siteConfig.ts.
 */

import { coreValues, type CardItem } from './values';

export type { CardItem };

export interface Stat {
  /** Keep as a bracketed placeholder (e.g. "[X]%") until you have real figures. */
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
}

export interface NewsItem {
  tag: string;
  date: string;
  title: string;
  excerpt: string;
}

export const home = {
  // 1. HERO ------------------------------------------------------------------
  hero: {
    name: 'Semester College',
    tagline: 'Learning for every stage of life',
    valueStatement:
      'A welcoming all-through school where students from their very first classroom to their final qualification are challenged, supported, and prepared for whatever comes next.',
    primaryCta: { label: 'Book a Visit', href: '/contact' as const },
    secondaryCta: { label: 'Enquire Now', href: '/contact' as const },
    // TEMPORARY stock photo — swap for a real Semester College hero photo via Cloudinary.
    image: {
      src: 'https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=2000&q=80',
      alt: 'Semester College students together on campus'
    }
  },

  // 2. INTRODUCTION ----------------------------------------------------------
  intro: {
    heading: 'Who we are',
    body:
      'Semester College is an all-through school educating students from primary through post-secondary education on one connected campus. We combine rigorous academics with genuine care, helping every learner grow in confidence, character, and curiosity. Whether your child is just starting school or preparing for university and beyond, they will find a place to belong here.',
    // TEMPORARY stock photo — swap via Cloudinary.
    image: {
      src: 'https://images.unsplash.com/photo-1774600787271-86f8f714c410?auto=format&fit=crop&w=1200&q=80',
      alt: 'The Semester College campus'
    }
  },

  // 3. CORE VALUES -----------------------------------------------------------
  values: {
    heading: 'Our core values',
    intro: 'The principles that guide everything we do, in and out of the classroom.',
    items: coreValues
  },

  // 4. WHY CHOOSE US ---------------------------------------------------------
  whyChooseUs: {
    heading: 'Why families choose Semester College',
    intro: 'A few of the things that set our school apart.',
    // TEMPORARY stock photo — swap via Cloudinary.
    image: {
      src: 'https://images.unsplash.com/photo-1758270704524-596810e891b5?auto=format&fit=crop&w=1200&q=80',
      alt: 'Students working together in class at Semester College'
    },
    items: [
      {
        icon: 'route',
        title: 'One school, every stage',
        description:
          'From the first day of primary to the final post-secondary qualification, students follow a single connected journey with no disruptive school changes.'
      },
      {
        icon: 'users',
        title: 'Small classes, real attention',
        description:
          'Low student-to-teacher ratios mean every learner is known by name and supported as an individual.'
      },
      {
        icon: 'graduation-cap',
        title: 'Qualified, caring teachers',
        description:
          'Our educators are experts in their subjects and genuinely committed to each student’s wellbeing and growth.'
      },
      {
        icon: 'sparkles',
        title: 'Beyond the classroom',
        description:
          'A rich programme of sport, arts, clubs, and leadership opportunities helps students discover their strengths.'
      }
    ] as CardItem[]
  },

  // 5. FACILITIES PREVIEW ----------------------------------------------------
  facilities: {
    heading: 'Spaces designed for learning',
    intro:
      'Modern, well-equipped facilities support every part of school life — from science to sport to the arts.',
    // TEMPORARY stock photo — swap via Cloudinary.
    image: {
      src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
      alt: 'Inside the Semester College library'
    },
    items: [
      {
        icon: 'flask-conical',
        title: 'Science & computer labs',
        description: 'Hands-on spaces for experiments, coding, and discovery across all year groups.'
      },
      {
        icon: 'book-open',
        title: 'Library & resource centre',
        description: 'A quiet, well-stocked hub for reading, research, and independent study.'
      },
      {
        icon: 'dumbbell',
        title: 'Sports & recreation',
        description: 'Courts, fields, and facilities that keep students active, healthy, and part of a team.'
      },
      {
        icon: 'palette',
        title: 'Creative arts studios',
        description: 'Dedicated spaces for music, drama, and visual art to help students express themselves.'
      }
    ] as CardItem[],
    cta: { label: 'Explore our facilities', href: '/facilities' as const }
  },

  // 6. ACADEMIC EXCELLENCE & ACHIEVEMENTS ------------------------------------
  // NOTE: stats use bracketed [X] placeholders on purpose — replace with real,
  // verified figures before launch. Do not publish invented numbers.
  achievements: {
    heading: 'A track record of achievement',
    intro:
      'Our students consistently progress to the next stage of their education well prepared and full of confidence.',
    stats: [
      { value: '[X]%', label: 'of graduates progress to university or further study' },
      { value: '[X]:1', label: 'average student-to-teacher ratio' },
      { value: '[X]+', label: 'co-curricular clubs and activities' },
      { value: '[X]', label: 'years educating our community' }
    ] as Stat[],
    cta: { label: 'See our achievements', href: '/achievements' as const }
  },

  // 7. TESTIMONIALS ----------------------------------------------------------
  // PLACEHOLDERS ONLY. Replace each quote and attribution with a real, approved
  // parent or student quote before launch. Do not invent quotes or names.
  testimonials: {
    heading: 'What our community says',
    items: [
      {
        quote: '[PLACEHOLDER TESTIMONIAL — replace with a real parent quote before launch.]',
        attribution: '[Attribution — e.g. Parent of a primary student]'
      },
      {
        quote: '[PLACEHOLDER TESTIMONIAL — replace with a real parent quote before launch.]',
        attribution: '[Attribution — e.g. Parent of a secondary student]'
      },
      {
        quote: '[PLACEHOLDER TESTIMONIAL — replace with a real student or alumni quote before launch.]',
        attribution: '[Attribution — e.g. Post-secondary graduate]'
      }
    ] as Testimonial[]
  },

  // 8. LATEST NEWS / EVENTS --------------------------------------------------
  // PLACEHOLDERS ONLY. Replace with real news and events before launch.
  news: {
    heading: 'Latest news & events',
    items: [
      {
        tag: '[Category]',
        date: '[Date]',
        title: '[PLACEHOLDER — replace with real news before launch]',
        excerpt: '[Short summary of the news item or upcoming event goes here.]'
      },
      {
        tag: '[Category]',
        date: '[Date]',
        title: '[PLACEHOLDER — replace with real news before launch]',
        excerpt: '[Short summary of the news item or upcoming event goes here.]'
      },
      {
        tag: '[Category]',
        date: '[Date]',
        title: '[PLACEHOLDER — replace with real news before launch]',
        excerpt: '[Short summary of the news item or upcoming event goes here.]'
      }
    ] as NewsItem[]
  },

  // 9. CONTACT CTA -----------------------------------------------------------
  // Contact details (address/phone/email) come from data/siteConfig.ts.
  contactCta: {
    heading: 'Come and see Semester College for yourself',
    body:
      'Book a visit, arrange a campus tour, or simply ask us a question — we would love to meet you and your family.',
    cta: { label: 'Get in touch', href: '/contact' as const }
  }
};
