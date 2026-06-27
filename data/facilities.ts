/**
 * Facilities page content for Semester College.
 *
 * SHOWCASE TEMPLATE: realistic but fictional sample content for a demo school.
 * Every `image.src` (and the video poster) is a TEMPORARY stock photo — swap
 * each for a real Semester College photo via Cloudinary before launch, keeping
 * the descriptive `alt`.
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

  intro: {
    heading: 'Explore our spaces'
  },

  items: [
    {
      image: {
        src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
        alt: 'A Semester College classroom with students and a teacher'
      },
      title: 'Classrooms',
      description:
        'Bright, comfortable classrooms with room for both group work and quiet, focused study — designed to keep learners of every age engaged.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1758685734030-a31d96462eec?auto=format&fit=crop&w=1200&q=80',
        alt: 'A science laboratory experiment at Semester College'
      },
      title: 'Science Laboratories',
      description:
        'Fully equipped biology, chemistry, and physics labs where students carry out hands-on experiments safely under expert supervision.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1659366647666-6a25b39d3a24?auto=format&fit=crop&w=1200&q=80',
        alt: 'The Semester College ICT laboratory with computers'
      },
      title: 'ICT Laboratory',
      description:
        'A modern computer lab with up-to-date workstations and reliable internet, giving every student access to digital skills, coding, and research.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
        alt: 'The Semester College library and bookshelves'
      },
      title: 'Library',
      description:
        'A quiet, well-stocked library with a growing collection of books and digital resources, plus dedicated areas for reading and independent study.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1616865774970-8f1069a6a3fd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Semester College sports fields and courts'
      },
      title: 'Sports Facilities',
      description:
        'Courts, a sports field, and recreation spaces that support a full programme of team sports, athletics, and everyday play.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1613688263142-67f1e0c25ef1?auto=format&fit=crop&w=1200&q=80',
        alt: 'A Semester College school bus'
      },
      title: 'School Buses',
      description:
        'A safe, well-maintained fleet serving routes across Ikeja, Maryland, Magodo, and beyond, so students travel to and from school with ease.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=1200&q=80',
        alt: 'The Semester College playground'
      },
      title: 'Playground',
      description:
        'Secure, age-appropriate play areas where our youngest students can run, climb, and make friends during break times.'
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1781415980730-bfcf192e38bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Semester College boarding accommodation'
      },
      title: 'Boarding Facilities',
      description:
        'Comfortable, supervised boarding houses that give students a safe and supportive home away from home throughout the term.'
    }
  ] as Facility[],

  // Video tour. `poster` is a TEMPORARY stock image standing in for a real video
  // thumbnail — wire the play button to a real campus-tour embed before launch.
  videoTour: {
    heading: 'Take a video tour',
    caption: 'Watch a short tour of life and learning at Semester College.',
    poster: {
      src: 'https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1600&q=80',
      alt: 'Students together on the Semester College campus'
    }
  }
};
