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
      '[PLACEHOLDER] Semester College offers a broad, all-through curriculum from primary to post-secondary level. [Replace with the specific curriculum, exam boards, and subject pathways your school follows.]'
  },
  {
    question: 'Do you provide transportation?',
    answer:
      '[PLACEHOLDER] Yes — school bus transport is available along several routes. [Replace with your actual routes, pick-up areas, timings, and fees.]'
  },
  {
    question: 'What extracurricular activities are available?',
    answer:
      '[PLACEHOLDER] Students can take part in a range of sports, arts, clubs, and leadership activities. [Replace with the specific clubs, teams, and programmes your school runs.]'
  },
  {
    question: 'How do I apply?',
    answer:
      'We do not use an online application system. To begin enrolment, please contact us or book a visit, and our admissions team will guide you through every step of the process.'
  }
];
