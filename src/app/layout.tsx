import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { JsonLd } from '@/components/JsonLd';
import { LanguageProvider } from '@/components/LanguageProvider';
import { SITE } from '@/data/site';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={organizationSchema} />
        <LanguageProvider>
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
          <MobileStickyCTA />
        </LanguageProvider>
      </body>
    </html>
  );
}
