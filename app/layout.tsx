import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Branmart School',
  description: 'A responsive school website for prospective students, parents, and community members.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Branmart School',
    description: 'Learn about our history, facilities, achievements, and contact information.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
