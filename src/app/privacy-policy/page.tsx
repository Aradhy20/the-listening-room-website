import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft)',
  description:
    'Privacy Policy draft for The Listening Room explaining how enquiry information, Google Form submissions, and personal data are handled.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: '820px' }}>
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <span className="eyebrow">Legal &amp; Privacy</span>
          <h1>Privacy Policy (Client Review Draft)</h1>
          <p>
            This draft outlines how {SITE.name} handles website enquiries and personal information.
            Please confirm final terms directly with {SITE.therapistName} before public launch.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '820px', display: 'grid', gap: '28px' }}>
          <div>
            <h2>1. Information Collected</h2>
            <p style={{ color: 'var(--muted)' }}>
              When you reach out via our official Google Form, email ({SITE.email}), or phone (
              {SITE.phone}), we may collect basic contact details such as your name, email address,
              phone number, and the general nature of your enquiry. Please do not submit detailed
              medical or mental health histories through general website forms.
            </p>
          </div>

          <div>
            <h2>2. Purpose of Collection</h2>
            <p style={{ color: 'var(--muted)' }}>
              Information is used solely to respond to your enquiry, discuss service suitability and
              availability, and coordinate requested counselling or mentoring sessions.
            </p>
          </div>

          <div>
            <h2>3. Third-Party Services</h2>
            <p style={{ color: 'var(--muted)' }}>
              Session enquiries linked to Google Forms are subject to Google’s privacy and security
              policies. Links to Instagram ({SITE.instagramHandle}) are governed by Meta/Instagram’s
              respective privacy terms. This website does not run third-party advertising trackers.
            </p>
          </div>

          <div>
            <h2>4. Data Storage &amp; Retention</h2>
            <p style={{ color: 'var(--muted)' }}>
              Enquiry details are retained only for as long as necessary to respond to your request
              or as required by applicable professional and legal obligations. Specific retention
              periods are confirmed during client onboarding.
            </p>
          </div>

          <div>
            <h2>5. Your Rights &amp; Contact</h2>
            <p style={{ color: 'var(--muted)' }}>
              You may request access to, correction of, or deletion of your enquiry information at
              any time by contacting {SITE.therapistName} at{' '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
