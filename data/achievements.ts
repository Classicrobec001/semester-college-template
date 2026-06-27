/**
 * Achievements page content for Semester College.
 *
 * This page builds parent trust, so the structure and labels are real and
 * credible — but EVERY specific award name, year, percentage, and person is a
 * clearly-bracketed placeholder. Do not replace these with fabricated metrics
 * or real-looking names; swap in verified, approved details before launch.
 */

export interface AwardItem {
  /** Bracketed placeholder name — keep the brackets until you have a real one. */
  name: string;
  meta: string;
  description: string;
}

export interface ExamStat {
  /** Use "[X]%"-style placeholders until you have verified figures. */
  value: string;
  label: string;
}

export interface AlumniStory {
  name: string;
  meta: string;
  story: string;
}

export const achievementsPage = {
  // 1. PAGE HEADER -----------------------------------------------------------
  header: {
    title: 'Our Achievements',
    subtitle:
      'A record of what our students and staff have accomplished together — across academics, competitions, and sport.'
  },

  // 2. COMPETITION AWARDS ----------------------------------------------------
  competitions: {
    heading: 'Competition awards',
    items: [
      {
        name: '[Award/competition name — e.g. regional science fair]',
        meta: '[Year]',
        description: '[Brief note on the competition and what our students achieved.]'
      },
      {
        name: '[Award/competition name — e.g. inter-school debate]',
        meta: '[Year]',
        description: '[Brief note on the competition and what our students achieved.]'
      },
      {
        name: '[Award/competition name — e.g. mathematics olympiad]',
        meta: '[Year]',
        description: '[Brief note on the competition and what our students achieved.]'
      },
      {
        name: '[Award/competition name — e.g. spelling bee]',
        meta: '[Year]',
        description: '[Brief note on the competition and what our students achieved.]'
      }
    ] as AwardItem[]
  },

  // 3. WAEC / NECO RESULTS ---------------------------------------------------
  examResults: {
    heading: 'WAEC & NECO results',
    intro:
      'Our senior students consistently perform well in national examinations and move on well prepared for the next stage.',
    note: '[Figures are placeholders — replace with your school’s verified WAEC/NECO results before launch.]',
    stats: [
      { value: '[X]%', label: 'WAEC credit passes (5+ including English & Maths)' },
      { value: '[X]%', label: 'NECO credit passes (5+ including English & Maths)' },
      { value: '[X]%', label: 'of graduates progressed to university or further study' }
    ] as ExamStat[]
  },

  // 4. ALUMNI SUCCESS STORIES ------------------------------------------------
  // Each card MUST stay clearly marked as a placeholder until replaced with a
  // real, approved alumni story. Do not invent names or stories.
  alumni: {
    heading: 'Alumni success stories',
    items: [
      {
        name: '[Alumnus / alumna name]',
        meta: '[Class of YYYY]',
        story: '[PLACEHOLDER — replace with real alumni story before launch.]'
      },
      {
        name: '[Alumnus / alumna name]',
        meta: '[Class of YYYY]',
        story: '[PLACEHOLDER — replace with real alumni story before launch.]'
      },
      {
        name: '[Alumnus / alumna name]',
        meta: '[Class of YYYY]',
        story: '[PLACEHOLDER — replace with real alumni story before launch.]'
      }
    ] as AlumniStory[]
  },

  // 5. SPORTS TROPHIES -------------------------------------------------------
  sports: {
    heading: 'Sports trophies',
    items: [
      {
        name: '[Trophy/title — e.g. inter-school football cup]',
        meta: '[Sport] · [Year]',
        description: '[Brief note on the tournament and result.]'
      },
      {
        name: '[Trophy/title — e.g. athletics championship]',
        meta: '[Sport] · [Year]',
        description: '[Brief note on the tournament and result.]'
      },
      {
        name: '[Trophy/title — e.g. basketball league]',
        meta: '[Sport] · [Year]',
        description: '[Brief note on the tournament and result.]'
      },
      {
        name: '[Trophy/title — e.g. table tennis tournament]',
        meta: '[Sport] · [Year]',
        description: '[Brief note on the tournament and result.]'
      }
    ] as AwardItem[]
  },

  // 6. ACADEMIC RECOGNITIONS -------------------------------------------------
  academics: {
    heading: 'Academic recognitions',
    items: [
      {
        name: '[Recognition/honour — e.g. best results in the district]',
        meta: '[Year]',
        description: '[Brief description of the recognition and who awarded it.]'
      },
      {
        name: '[Recognition/honour — e.g. subject excellence award]',
        meta: '[Year]',
        description: '[Brief description of the recognition and who awarded it.]'
      },
      {
        name: '[Recognition/honour — e.g. teacher of the year]',
        meta: '[Year]',
        description: '[Brief description of the recognition and who awarded it.]'
      },
      {
        name: '[Recognition/honour — e.g. scholarship awarded to a student]',
        meta: '[Year]',
        description: '[Brief description of the recognition and who awarded it.]'
      }
    ] as AwardItem[]
  }
};
