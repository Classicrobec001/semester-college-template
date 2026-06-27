import './globals.css';
import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { Layout } from '../components/Layout';
import { siteConfig } from '../data/siteConfig';

// Site-wide display font for headings (resolved via --font-display in globals.css).
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap'
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
