import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { JsonLd } from '@/components/JsonLd';
import { SITE } from '@/data/site';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#f7f4ed',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.therapistName} — A Space to Be Heard`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.therapistName} — A Space to Be Heard`,
    description: SITE.description,
    images: [
      {
        url: '/assets/brand/you-are-heard-here.jpg',
        width: 1254,
        height: 1254,
        alt: 'The Listening Room — You Are Heard Here',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.therapistName}`,
    description: SITE.description,
    images: ['/assets/brand/you-are-heard-here.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    sameAs: [SITE.instagramUrl],
    founder: {
      '@type': 'Person',
      name: SITE.therapistName,
      jobTitle: SITE.title,
    },
  };

  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={organizationSchema} />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
