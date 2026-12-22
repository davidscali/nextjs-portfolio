import type { Metadata } from 'next';
import './globals.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

const description =
  'I connect marketing, analytics, and AI engineering to turn hard growth questions into decisions teams can trust - and build the systems that keep those answers reliable.';

export const metadata: Metadata = {
  metadataBase: new URL('https://davidscali-portfolio.vercel.app'),
  title: 'David Cohen Scali - Marketing Data Analyst & AI Engineer',
  description,
  openGraph: {
    title: 'David Cohen Scali - Marketing Data Analyst & AI Engineer',
    description,
    type: 'website',
    images: ['/logos/myphoto.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'David Cohen Scali - Marketing Data Analyst & AI Engineer',
    description,
    images: ['/logos/myphoto.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SpeedInsights />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
