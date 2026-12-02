import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, PT_Sans_Narrow, Inter_Tight } from 'next/font/google';
import './globals.css';
import { site } from '@/content/site';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';
import ScrollProgress from '@/components/layout/ScrollProgress';
import Preloader from '@/components/layout/Preloader';
import PageTransition from '@/components/layout/PageTransition';

// Headings: Inter Tight. Paragraphs: Plus Jakarta Sans.
const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
// Labels, tags and small caps text. Kept on the --font-mono variable so existing `font-mono` classes pick it up.
const mono = PT_Sans_Narrow({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono', display: 'swap' });

export const viewport: Viewport = { themeColor: '#FFFFFF' };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Designer',
  url: site.url,
  email: site.email,
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-blueberry px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll>
          <Cursor />
          <ScrollProgress />
          <Header />
          <PageTransition>
            <main id="main">{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
