import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Platform & Feature Showcase',
  description:
    'Interactive demonstration showcase of The Listening Room website features, distinguishing live features, interactive demos, and external integrations.',
  alternates: { canonical: '/features' },
};

const FEATURES = [
  {
    title: '1. Online Appointment Booking',
    status: 'Interactive Demo',
    statusType: 'demo',
    href: '/book-session',
    what: 'Multi-step service selection, timezone-aware date/time picker, minimal contact capture, and confirmation preview.',
    why: 'Reduces friction for new visitors compared to sending everyone directly to a long intake form.',
  },
  {
    title: '2. Guided Support Finder',
    status: 'Fully Implemented',
    statusType: 'live',
    href: '/find-support',
    what: 'Non-diagnostic interactive guide that points visitors to 1:1 Counselling, Child-Focused Support, Mentoring, or Resources.',
    why: 'Helps unsure visitors navigate the site gently without diagnosing or collecting clinical histories.',
  },
  {
    title: '3. Mental Wellness Resource Library',
    status: 'Fully Implemented',
    statusType: 'live',
    href: '/resources',
    what: 'Searchable, category-filterable library of 9 educational articles with reading time, share, and print support.',
    why: 'Turns Instagram reflections into evergreen, SEO-discoverable educational guides.',
  },
  {
    title: '4. Printable Digital Worksheets',
    status: 'Fully Implemented (Pending Review)',
    statusType: 'live',
    href: '/resources/worksheets',
    what: '6 structured reflection worksheets with clean print-to-PDF formatting and educational disclaimers.',
    why: 'Provides tangible, non-clinical self-reflection tools visitors can download or print.',
  },
  {
    title: '5. Practice Admin Dashboard',
    status: 'Interactive Demo',
    statusType: 'demo',
    href: '/admin',
    what: 'Passcode-protected dashboard for Stage 1 enquiries, article drafts, Instagram curation, and settings.',
    why: 'Shows how Ishita can manage website content and enquiries without touching code or storing clinical notes.',
  },
  {
    title: '6. Private Client Portal',
    status: 'Prototype Demo',
    statusType: 'demo',
    href: '/client-portal',
    what: 'Clean sign-in preview displaying sample upcoming session info and Stage 2 consent form navigation.',
    why: 'Demonstrates a future portal experience prior to selecting a compliant practice-management provider.',
  },
  {
    title: '7. Instagram Content Manager',
    status: 'Implemented + Admin Demo',
    statusType: 'live',
    href: '/admin',
    what: 'Curated local-asset Instagram gallery with direct post links and admin feature/unfeature controls.',
    why: 'Keeps the website visually fresh using authentic client-owned assets without temporary CDN links.',
  },
  {
    title: '8. Website Analytics Overview',
    status: 'Requires External Provider',
    statusType: 'pending',
    href: '/admin',
    what: 'Privacy-conscious analytics architecture for page views, booking CTA clicks, and device split.',
    why: 'Measures what content resonates without tracking private enquiry messages.',
  },
  {
    title: '9. English & Hindi Language Support',
    status: 'Implemented (Draft Hindi)',
    statusType: 'live',
    href: '/',
    what: 'Header language switcher (EN / हिन्दी) translating navigation, hero, and footer disclaimer.',
    why: 'Makes the practice more welcoming to bilingual visitors once Hindi copy is therapist-reviewed.',
  },
  {
    title: '10. Automated Notifications',
    status: 'Requires External Provider',
    statusType: 'pending',
    href: '/admin',
    what: 'Non-clinical email/reminder template architecture for enquiries, bookings, and rescheduling.',
    why: 'Saves administrative time once an email provider (e.g. Resend) and approved templates are connected.',
  },
] as const;

export default function FeaturesShowcasePage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Platform Demo' }]} />
          <span className="eyebrow">Client Demonstration Mode</span>
          <h1>The Listening Room — Feature Showcase</h1>
          <p>
            An overview of implemented website features, interactive demos, and roadmap
            integrations prepared for client review.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="cards-2">
            {FEATURES.map((feat) => (
              <article key={feat.title} className="card" style={{ gap: '12px' }}>
                <span className={`badge ${feat.statusType}`} style={{ alignSelf: 'start' }}>
                  {feat.status}
                </span>
                <h2 style={{ fontSize: '24px' }}>{feat.title}</h2>
                <p style={{ fontSize: '14.5px', color: 'var(--ink)' }}>
                  <strong>What it does:</strong> {feat.what}
                </p>
                <p style={{ fontSize: '14px', color: 'var(--muted)', flex: 1 }}>
                  <strong>Why it helps:</strong> {feat.why}
                </p>
                <Link
                  href={feat.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: 'var(--green)',
                    textDecoration: 'none',
                  }}
                >
                  Open Feature <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
