import './globals.css';
import type { Metadata } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import { Layout } from '../components/Layout';
import { siteConfig } from '../data/siteConfig';

// One clean, highly legible grotesque site-wide — display via weight + size contrast, not a second face.
const sans = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-hanken',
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
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Flags JS synchronously so scroll-reveals start hidden only when JS can reveal them
            (no-JS / headless / reduced-motion render fully visible — content is never gated). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduce-motion')}catch(e){}"
          }}
        />
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
