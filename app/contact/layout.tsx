import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Semester College',
  description: 'Get in touch with Semester College. Find our address, phone, email, and send us a message directly through our contact form.'
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
