/**
 * Gallery page content for Semester College.
 *
 * SHOWCASE TEMPLATE: photos and video thumbnails are TEMPORARY stock images —
 * swap each `src` for a real Semester College photo/video via Cloudinary before
 * launch, keeping the descriptive `alt`. To add or remove photos, edit the
 * `images` array of a category.
 */

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GalleryCategory {
  key: string;
  name: string;
  images: GalleryImage[];
}

const img = (id: string, alt: string): GalleryImage => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`,
  alt
});

export const galleryPage = {
  header: {
    title: 'Gallery',
    subtitle: 'Moments from life at Semester College — ceremonies, sport, culture, trips, and everyday learning.'
  },

  categories: [
    {
      key: 'graduation',
      name: 'Graduation Ceremonies',
      images: [
        img('photo-1607013407627-6ee814329547', 'Graduates holding their caps in the air'),
        img('photo-1541339907198-e08756dedf3f', 'Graduation caps thrown in celebration'),
        img('photo-1623461487986-9400110de28e', 'A graduate in cap and gown')
      ]
    },
    {
      key: 'sports-day',
      name: 'Sports Day',
      images: [
        img('photo-1525026198548-4baa812f1183', 'Students running together outdoors'),
        img('photo-1763639700456-e243b444c974', 'Children lined up at the start of a race'),
        img('photo-1728060560980-e39712526b7a', 'Runners competing on a track')
      ]
    },
    {
      key: 'cultural-day',
      name: 'Cultural Day',
      images: [
        img('photo-1756370256926-e48ca54c5efe', 'Performers in colourful traditional attire'),
        img('photo-1741272689174-f7f03b09a0ab', 'A traditional dance performance'),
        img('photo-1603929832681-00d8f727063c', 'A cultural dance procession in costume')
      ]
    },
    {
      key: 'excursions',
      name: 'Excursions',
      images: [
        img('photo-1687198119493-d2c21edf8a7c', 'Students hiking on a trail'),
        img('photo-1597430379423-3b91d1539dbf', 'Students exploring a forest on a trip'),
        img('photo-1536607961765-592e80bcc19e', 'A group walking outdoors near the mountains')
      ]
    },
    {
      key: 'classroom',
      name: 'Classroom Activities',
      images: [
        img('photo-1577896851231-70ef18881754', 'A teacher working with students in class'),
        img('photo-1758270705518-b61b40527e76', 'Students collaborating on a task'),
        img('photo-1758270704524-596810e891b5', 'Students smiling during a lesson'),
        img('photo-1758685734030-a31d96462eec', 'A hands-on science experiment in class')
      ]
    },
    {
      key: 'events',
      name: 'Events',
      images: [
        img('photo-1763962274119-1a0a0d418520', 'An audience watching a school performance'),
        img('photo-1778876088549-76d29de0834c', 'A full auditorium during an event'),
        img('photo-1773828755374-0ee802d9f44b', 'A speaker presenting at a school event')
      ]
    }
  ] as GalleryCategory[],

  // Video highlights. Each `poster` is a TEMPORARY stock thumbnail — wire the
  // play button to a real video embed before launch.
  videos: {
    heading: 'Video highlights',
    intro: 'A closer look at our campus and community.',
    items: [
      {
        title: 'Campus tour',
        poster: {
          src: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80',
          alt: 'The Semester College campus'
        }
      },
      {
        title: 'Life at Semester College',
        poster: {
          src: 'https://images.unsplash.com/photo-1758270704524-596810e891b5?auto=format&fit=crop&w=1200&q=80',
          alt: 'Students during a lesson at Semester College'
        }
      }
    ]
  }
};
