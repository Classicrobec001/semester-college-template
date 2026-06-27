export const siteConfig = {
  name: 'Semester College',
  description: 'A responsive school website for parents, students, and community members.',
  // SHOWCASE TEMPLATE: realistic but fictional sample contact details for a demo
  // Lagos school — replace with the real school's details before launch.
  contact: {
    phone: '+234 801 234 5678',
    email: 'hello@semestercollege.edu.ng',
    address: '12 Adeyemi Crescent, Ikeja GRA, Lagos, Nigeria',
    // WhatsApp: digits only with country code, no "+" or spaces.
    whatsapp: '2348012345678'
  },
  social: {
    facebook: 'https://facebook.com/semestercollege',
    instagram: 'https://instagram.com/semestercollege',
    x: 'https://x.com/semestercollege'
  }
};

/** Build a valid `tel:` URI by stripping spaces/punctuation from a phone number. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
