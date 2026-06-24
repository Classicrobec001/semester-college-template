import './globals.css';
import type { Metadata } from 'next';
import { Layout } from '../components/Layout';
import { siteConfig } from '../data/siteConfig';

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
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
