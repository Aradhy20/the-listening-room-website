import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Important disclaimer for The Listening Room regarding educational content, professional scope, and non-emergency support.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: '820px' }}>
          <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
          <span className="eyebrow">Important Notice</span>
          <h1>Website &amp; Educational Disclaimer</h1>
          <p>
            Please read this notice carefully before using the resources or enquiry links on{' '}
            {SITE.name}.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '820px', display: 'grid', gap: '28px' }}>
          <div>
            <h2>1. Educational Information Only</h2>
            <p style={{ color: 'var(--muted)' }}>
              All articles, reflections, and descriptions on this website are provided for general
              educational and informational purposes only. Reading this website or following{' '}
              {SITE.instagramHandle} does not establish a therapist-client relationship and does not
              replace individualized psychological assessment, diagnosis, or medical care.
            </p>
          </div>

          <div>
            <h2>2. Not an Emergency or Crisis Service</h2>
            <p style={{ color: 'var(--muted)' }}>
              {SITE.name} does not provide 24/7 crisis intervention, emergency psychiatric care, or
              suicide prevention services. If you or someone else is in immediate danger or
              experiencing an acute crisis, please contact your local emergency services, go to the
              nearest hospital emergency room, or reach out to a verified crisis helpline
              immediately.
            </p>
          </div>

          <div>
            <h2>3. No Guaranteed Outcomes</h2>
            <p style={{ color: 'var(--muted)' }}>
              Counselling, child-focused support, and mentoring are collaborative processes. While
              every effort is made to provide a supportive, respectful, and trauma-informed space,
              no specific clinical or personal outcomes can be guaranteed.
            </p>
          </div>

          <div>
            <h2>4. Confirming Details Directly</h2>
            <p style={{ color: 'var(--muted)' }}>
              Session availability, fees, cancellation policies, and service suitability should be
              confirmed directly with {SITE.therapistName} via{' '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or the official enquiry form before
              commencing sessions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
