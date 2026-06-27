/**
 * About page content for Semester College.
 *
 * SHOWCASE TEMPLATE: this is realistic but entirely fictional sample content for
 * a demo school. Names, dates, and affiliations are illustrative only — replace
 * with the real school's details (and a real Principal photo via Cloudinary)
 * before using in production. Core values come from data/values.ts; FAQ from
 * data/faq.ts.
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
      'Founded in 1999, Semester College began as a small primary school with just three classrooms and a simple conviction: that one school could nurture a child through every stage of their education. Families were drawn from the start to our blend of academic rigour and genuine care.',
      'Over the next two decades the school grew into a full all-through institution, adding secondary and post-secondary programmes, modern laboratories, a library, and sporting facilities — while holding on to the close, personal attention that defined our earliest days.',
      'Today, Semester College educates students from Nursery through post-secondary on one connected campus, and our graduates go on to leading universities in Nigeria and beyond. Our story is still being written, by every student who walks through our gates.'
    ]
  },

  // 3. MISSION & VISION ------------------------------------------------------
  missionVision: {
    heading: 'Our mission & vision',
    mission: {
      title: 'Our mission',
      body:
        'To provide an inclusive, supportive, and academically rigorous education that helps every student — from their first year of primary to their final post-secondary qualification — grow in knowledge, character, and confidence.'
    },
    vision: {
      title: 'Our vision',
      body:
        'To be a school where learners of every age discover their potential, value one another, and leave ready to contribute meaningfully to their communities and the wider world.'
    }
  },

  // 4. CORE VALUES (content comes from data/values.ts) -----------------------
  values: {
    heading: 'Our core values',
    intro: 'The principles that guide everything we do, in and out of the classroom.'
  },

  // 5. MESSAGE FROM THE PRINCIPAL --------------------------------------------
  // IMAGE SWAP: replace `image.src` with a real Cloudinary photo of the
  // Principal. Name below is an illustrative, fictional sample.
  principal: {
    heading: 'A message from our Principal',
    image: {
      src: 'https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&w=900&q=80',
      alt: 'Portrait of the Semester College Principal (sample photo)'
    },
    message: [
      'Welcome to Semester College. For more than twenty years, our community has been built on a simple promise: to know every child as an individual and to help them flourish — academically, socially, and personally.',
      'Whether your child is taking their very first steps in our Nursery or preparing for university after Senior Secondary, you will find dedicated teachers, a safe and caring environment, and high expectations matched by real support. We would be delighted to welcome your family for a visit.'
    ],
    name: 'Mrs. Folake Adeyemi',
    title: 'Principal, Semester College'
  },

  // 6. ACCREDITATION & AFFILIATIONS ------------------------------------------
  // Illustrative sample affiliations — replace with the school's real
  // accreditation logos/bodies before launch.
  accreditation: {
    heading: 'Accreditation & affiliations',
    intro: 'Recognised by and affiliated with respected education bodies across Nigeria.',
    affiliations: [
      'Lagos State Ministry of Education',
      'WAEC',
      'NECO',
      'NAPPS Nigeria'
    ]
  },

  // 7. FAQ (questions/answers come from data/faq.ts) -------------------------
  faq: {
    heading: 'Frequently asked questions',
    intro: 'Answers to some of the questions families ask us most often.'
  }
};
