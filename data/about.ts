/**
 * About page content for Semester College.
 *
 * Edit all About-page wording here. Core values are NOT duplicated here — they
 * are pulled from data/values.ts (shared with the homepage). FAQ content lives
 * in data/faq.ts. The Principal portrait is a temporary stock photo: swap
 * `principal.image.src` for a real Cloudinary URL before launch.
 */

export const about = {
  // 1. PAGE HEADER -----------------------------------------------------------
  header: {
    title: 'About Semester College',
    subtitle: 'An all-through school nurturing curious minds from primary to post-secondary.'
  },

  // 2. SCHOOL HISTORY --------------------------------------------------------
  history: {
    heading: 'Our history',
    paragraphs: [
      '[PLACEHOLDER] Semester College was founded on a simple belief: that one school can support a child through every stage of their education. From our earliest days we set out to bring primary, secondary, and post-secondary learning together on a single, connected campus.',
      '[PLACEHOLDER] Over the years we have grown into a close community of students, families, and dedicated staff, while holding on to the personal attention that defined us from the start. [Replace with your school’s real founding story, dates, and key milestones.]',
      '[PLACEHOLDER] Today, Semester College continues to combine academic rigour with genuine care, preparing learners of all ages for university, careers, and life beyond the classroom.'
    ]
  },

  // 3. MISSION & VISION ------------------------------------------------------
  missionVision: {
    heading: 'Our mission & vision',
    mission: {
      title: 'Our mission',
      body:
        '[PLACEHOLDER] To provide an inclusive, supportive, and academically rigorous education that helps every student — from their first year of primary to their final post-secondary qualification — grow in knowledge, character, and confidence.'
    },
    vision: {
      title: 'Our vision',
      body:
        '[PLACEHOLDER] To be a school where learners of every age discover their potential, value one another, and leave ready to contribute meaningfully to the world around them.'
    }
  },

  // 4. CORE VALUES (content comes from data/values.ts) -----------------------
  values: {
    heading: 'Our core values',
    intro: 'The principles that guide everything we do, in and out of the classroom.'
  },

  // 5. MESSAGE FROM THE PRINCIPAL --------------------------------------------
  // IMAGE SWAP: replace `image.src` with a real Cloudinary photo of the
  // Principal. The message and name below are placeholders.
  principal: {
    heading: 'A message from our Principal',
    image: {
      src: 'https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&w=900&q=80',
      alt: 'Placeholder portrait of the Semester College Principal'
    },
    message: [
      '[PLACEHOLDER MESSAGE — replace with a real message from your Principal before launch.]',
      'Welcome to Semester College. Whether your child is taking their very first steps in primary school or preparing for life after post-secondary, our goal is the same: to know every student as an individual and to help them thrive both academically and personally. We look forward to welcoming your family to our community.'
    ],
    name: '[Principal name]',
    title: 'Principal, Semester College'
  },

  // 6. ACCREDITATION & AFFILIATIONS ------------------------------------------
  accreditation: {
    heading: 'Accreditation & affiliations',
    note: '[replace with real accreditation logos]',
    // Number of placeholder logo slots to render.
    logoCount: 4
  },

  // 7. FAQ (questions/answers come from data/faq.ts) -------------------------
  faq: {
    heading: 'Frequently asked questions',
    intro: 'Answers to some of the questions families ask us most often.'
  }
};
