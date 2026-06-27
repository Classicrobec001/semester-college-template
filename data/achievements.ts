/**
 * Achievements page content for Semester College.
 *
 * SHOWCASE TEMPLATE: all awards, figures, and names below are realistic but
 * entirely FICTIONAL sample content for a demo school. Replace with the real
 * school's verified results, awards, and approved alumni stories before launch.
 * No real individuals or any real institution's actual data are represented.
 */

export interface AwardItem {
  name: string;
  meta: string;
  description: string;
}

export interface ExamStat {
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
        name: 'State Inter-School Science Fair — 1st Place',
        meta: '2024',
        description: 'Our senior science team took first place for a project on affordable water purification.'
      },
      {
        name: 'Regional Mathematics Olympiad — Gold',
        meta: '2024',
        description: 'Three of our students finished in the regional top ten, bringing home a team gold.'
      },
      {
        name: 'National Debate Championship — Finalists',
        meta: '2023',
        description: 'Our debate club reached the national final, ranked among the best in the country.'
      },
      {
        name: 'Junior Spelling Bee — Champions',
        meta: '2023',
        description: 'Our primary team won the zonal spelling bee for the second year running.'
      }
    ] as AwardItem[]
  },

  // 3. WAEC / NECO RESULTS ---------------------------------------------------
  // Illustrative sample figures for a fictional graduating class.
  examResults: {
    heading: 'WAEC & NECO results',
    intro:
      'Our senior students consistently perform well in national examinations and move on well prepared for the next stage.',
    note: 'Sample results based on a recent senior secondary graduating class.',
    stats: [
      { value: '92%', label: 'WAEC credit passes (5+ including English & Maths)' },
      { value: '89%', label: 'NECO credit passes (5+ including English & Maths)' },
      { value: '95%', label: 'of graduates progressed to university or further study' }
    ] as ExamStat[]
  },

  // 4. ALUMNI SUCCESS STORIES ------------------------------------------------
  alumni: {
    heading: 'Alumni success stories',
    items: [
      {
        name: 'Chidinma Eze',
        meta: 'Class of 2016',
        story:
          'After excelling in the sciences at Semester College, Chidinma went on to study Medicine at the University of Lagos and now works as a junior doctor.'
      },
      {
        name: 'Tunde Bakare',
        meta: 'Class of 2014',
        story:
          'Tunde discovered a love of coding in our ICT lab. He read Computer Science at university and now builds software at a Lagos fintech company.'
      },
      {
        name: 'Aisha Mohammed',
        meta: 'Class of 2018',
        story:
          'A standout debater and head girl, Aisha studied Law and is currently completing her training at the Nigerian Law School.'
      }
    ] as AlumniStory[]
  },

  // 5. SPORTS TROPHIES -------------------------------------------------------
  sports: {
    heading: 'Sports trophies',
    items: [
      {
        name: 'Lagos Schools Football Cup — Winners',
        meta: 'Football · 2024',
        description: 'Our senior boys lifted the cup after an unbeaten run through the tournament.'
      },
      {
        name: 'Inter-House Athletics Championship',
        meta: 'Athletics · 2024',
        description: 'Record-breaking performances across track and field events on sports day.'
      },
      {
        name: 'Zonal Basketball League — Runners-up',
        meta: 'Basketball · 2023',
        description: 'Our girls’ team finished second in a closely contested zonal final.'
      },
      {
        name: 'Table Tennis Open — Champions',
        meta: 'Table tennis · 2023',
        description: 'Two of our students took the singles and doubles titles.'
      }
    ] as AwardItem[]
  },

  // 6. ACADEMIC RECOGNITIONS -------------------------------------------------
  academics: {
    heading: 'Academic recognitions',
    items: [
      {
        name: 'Best WAEC Results in the District',
        meta: '2024',
        description: 'Recognised by the local education authority for outstanding examination performance.'
      },
      {
        name: 'Subject Excellence Award — Sciences',
        meta: '2023',
        description: 'Honoured for consistently strong results across biology, chemistry, and physics.'
      },
      {
        name: 'Teacher of the Year — State Award',
        meta: '2023',
        description: 'One of our senior teachers received a state award for excellence in teaching.'
      },
      {
        name: 'Merit Scholarships Awarded',
        meta: '2022',
        description: 'Several graduating students earned merit scholarships to leading universities.'
      }
    ] as AwardItem[]
  }
};
