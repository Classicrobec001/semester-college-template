/**
 * Shared frequently-asked questions.
 *
 * Rendered via components/FAQ.tsx. Stored here so the SAME FAQ can appear on
 * both the About page and the Contact page without duplicating copy.
 *
 * Answers are editable placeholders — refine the wording before launch. The
 * "How do I apply?" answer reflects that there is NO online application system.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'What curriculum do you offer?',
    answer:
      'Semester College follows the Nigerian national curriculum alongside international best practice, from Nursery and Primary through Junior and Senior Secondary. Senior students are prepared for the WAEC and NECO examinations across science, arts, and commercial subject pathways.'
  },
  {
    question: 'Do you provide transportation?',
    answer:
      'Yes. Our school buses run daily along established routes across Ikeja, Maryland, Magodo, and the surrounding areas. Pick-up and drop-off points, timings, and fees vary by route — contact the school office for the schedule nearest you.'
  },
  {
    question: 'What extracurricular activities are available?',
    answer:
      'Students can join a wide range of clubs and teams — football, basketball, athletics, debate, music, drama, coding, and the press club among them — alongside regular excursions, community projects, and leadership programmes.'
  },
  {
    question: 'How do I apply?',
    answer:
      'We do not use an online application system. To begin enrolment, please contact us or book a visit, and our admissions team will guide you through every step of the process.'
  }
];
