import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { MobileCtaBar } from '../components/mobile-cta-bar';
import { SiteFooter } from '../components/site-footer';
import { SiteHeader } from '../components/site-header';
import { getSiteUrl, site } from '../lib/content';

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const body = Manrope({ subsets: ['latin'], variable: '--font-body' });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`
  },
  description: site.description,
  keywords: [
    'Av Drive Travels',
    'Indore cab booking',
    'Indore taxi service',
    'airport transfer Indore',
    'outstation cab Indore',
    'Ujjain Omkareshwar cab',
    'tour and travels India'
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [
      {
        url: '/logo.jpg',
        width: 640,
        height: 640,
        alt: site.name
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/logo.jpg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileCtaBar />
      </body>
    </html>
  );
}