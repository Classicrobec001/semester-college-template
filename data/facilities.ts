/**
 * Facilities page content for Semester College.
 *
 * Edit all Facilities-page wording here. Every `image.src` is a TEMPORARY
 * stock photo (Unsplash) used as a placeholder — swap each one for a real
 * Semester College photo via Cloudinary before launch. Keep the descriptive
 * `alt` text when you swap.
 */

export interface Facility {
  image: { src: string; alt: string };
  title: string;
  description: string;
}

export const facilitiesPage = {
  header: {
    title: 'Our Facilities',
    subtitle:
      'Modern, well-equipped spaces that support learning, play, and growth at every stage — from primary through post-secondary.'
  },

  // Section heading for the grid of facilities.
  intro: {
    heading: 'Explore our spaces'
  },

  // Each facility: placeholder photo + title + short placeholder description.
  items: [
    {
      image: {
        src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of a Semester College classroom with students and a teacher'
      },
      title: 'Classrooms',
      description:
        '[PLACEHOLDER] Bright, comfortable classrooms designed for focused learning, with space for both group work and individual study across all year groups.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1758685734030-a31d96462eec?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of a Semester College science laboratory experiment'
      },
      title: 'Science Laboratories',
      description:
        '[PLACEHOLDER] Fully equipped laboratories where students carry out hands-on experiments in biology, chemistry, and physics in a safe, supervised environment.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1659366647666-6a25b39d3a24?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of the Semester College ICT laboratory with computers'
      },
      title: 'ICT Laboratory',
      description:
        '[PLACEHOLDER] A modern computer lab with up-to-date hardware and software, giving every student access to digital skills, coding, and research tools.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of the Semester College library and bookshelves'
      },
      title: 'Library',
      description:
        '[PLACEHOLDER] A quiet, well-stocked library with books, digital resources, and dedicated reading and study areas to support independent learning.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1616865774970-8f1069a6a3fd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of Semester College sports fields and courts'
      },
      title: 'Sports Facilities',
      description:
        '[PLACEHOLDER] Fields, courts, and recreation spaces that keep students active and healthy, supporting a full programme of team sports and athletics.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1613688263142-67f1e0c25ef1?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of a Semester College school bus'
      },
      title: 'School Buses',
      description:
        '[PLACEHOLDER] A safe, reliable fleet of school buses serving routes across the area, helping students get to and from school comfortably each day.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of the Semester College playground'
      },
      title: 'Playground',
      description:
        '[PLACEHOLDER] Secure, age-appropriate play areas where younger students can run, play, and socialise safely during breaks and recreation time.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1781415980730-bfcf192e38bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Placeholder photo of Semester College boarding accommodation'
      },
      title: 'Boarding Facilities',
      description:
        '[PLACEHOLDER] Comfortable, supervised boarding accommodation that offers students a safe, supportive home away from home throughout the term.'
    }
  ] as Facility[],

  // A single, clearly-marked spot for real video embeds to be added later.
  videoTour: {
    heading: 'Take a video tour',
    note: '[video placeholder]'
  }
};
