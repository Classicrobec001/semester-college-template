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
  /** Sample figure (e.g. "95%") — replace with real, verified numbers. */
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
    // Best results: a single bright, smiling student on a fairly plain background.
    image: {
      src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1100&q=80',
      alt: 'A confident Semester College student'
    }
  },

  // STATS BAR (sits directly under the hero) ---------------------------------
  // Short, punchy headline figures — replace with real, verified numbers.
  heroStats: [
    { icon: 'users', value: '1,200+', label: 'Students enrolled' },
    { icon: 'graduation-cap', value: '18:1', label: 'Student–teacher ratio' },
    { icon: 'sparkles', value: '30+', label: 'Clubs & activities' },
    { icon: 'award', value: '25+', label: 'Years of excellence' }
  ] as { icon: CardItem['icon']; value: string; label: string }[],

  // 2. INTRODUCTION ----------------------------------------------------------
  intro: {
    heading: 'Who we are',
    body:
      'Semester College is an all-through school educating students from primary through post-secondary education on one connected campus. We combine rigorous academics with genuine care, helping every learner grow in confidence, character, and curiosity. Whether your child is just starting school or preparing for university and beyond, they will find a place to belong here.',
    // TEMPORARY stock photo — swap via Cloudinary.
    image: {
      src: 'https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1200&q=80',
      alt: 'Semester College students learning together on campus'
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
      src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80',
      alt: 'Students working together in a small group at Semester College'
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
      src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
      alt: 'Students studying together in the Semester College library'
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
  // SHOWCASE: illustrative sample figures — replace with real, verified numbers.
  achievements: {
    heading: 'A track record of achievement',
    intro:
      'Our students consistently progress to the next stage of their education well prepared and full of confidence.',
    stats: [
      { value: '95%', label: 'of graduates progress to university or further study' },
      { value: '18:1', label: 'average student-to-teacher ratio' },
      { value: '30+', label: 'co-curricular clubs and activities' },
      { value: '25+', label: 'years educating our community' }
    ] as Stat[],
    cta: { label: 'See our achievements', href: '/achievements' as const }
  },

  // 7. TESTIMONIALS ----------------------------------------------------------
  // SHOWCASE: realistic but fictional sample quotes — replace with real, approved
  // quotes (and names) before launch. No real individuals are represented.
  testimonials: {
    heading: 'What our community says',
    items: [
      {
        quote:
          'My daughter has grown so much in confidence since joining Semester College. Her teachers genuinely know her, and because it is one school for every stage, we never worry about moving her elsewhere.',
        attribution: 'Mrs. Ngozi Okafor, parent of a Year 5 pupil'
      },
      {
        quote:
          'The science and ICT labs are excellent, and the teachers push the students to aim high. My son left with the WAEC results he needed for his first-choice university.',
        attribution: 'Mr. Bola Akinyemi, parent of a Senior Secondary student'
      },
      {
        quote:
          'I joined in primary and graduated from the post-secondary programme. The debate club and the support of caring teachers shaped who I am today.',
        attribution: 'Zainab Yusuf, Class of 2019'
      }
    ] as Testimonial[]
  },

  // 8. LATEST NEWS / EVENTS --------------------------------------------------
  // SHOWCASE: sample posts — replace with real news and events before launch.
  news: {
    heading: 'Latest news & events',
    items: [
      {
        tag: 'Admissions',
        date: '12 June 2026',
        title: 'Applications now open for the 2026/2027 session',
        excerpt: 'Book a campus visit to meet our admissions team and tour the school ahead of the new academic year.'
      },
      {
        tag: 'Sports',
        date: '28 May 2026',
        title: 'Semester College wins the Lagos Schools Football Cup',
        excerpt: 'Our senior boys capped an unbeaten season with a 2–0 victory in a hard-fought final.'
      },
      {
        tag: 'Events',
        date: '15 May 2026',
        title: 'A vibrant Cultural Day celebration',
        excerpt: 'Students showcased music, dance, and traditional dress from across Nigeria and beyond.'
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
