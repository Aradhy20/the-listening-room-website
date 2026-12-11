import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookingCTA } from '@/components/BookingCTA';

const service = SERVICES[2];

export const metadata: Metadata = {
  title: 'Accessible Mentoring',
  description:
    'Accessible mentoring at The Listening Room for reflection, self-awareness, and personal growth — distinct from clinical psychotherapy.',
  alternates: { canonical: '/services/mentoring' },
};

export default function MentoringPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[{ label: 'Services', href: '/services' }, { label: service.name }]}
          />
          <span className="eyebrow">Personal Growth &amp; Reflection</span>
          <h1>{service.name}</h1>
          <p>{service.tagline}</p>
          <div className="actions">
            <a
              className="btn"
              href={SITE.bookingFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {service.ctaLabel} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What mentoring involves</span>
            <h2>A supportive space for clarity and self-awareness.</h2>
            <p>
              Mentoring is intended for individuals looking for structured reflection, personal
              growth, and everyday clarity. It is distinct from clinical psychotherapy and mental
              health treatment.
            </p>
          </div>

          <div className="cards-3">
            {service.focusAreas.map((area) => (
              <div className="card" key={area.title}>
                <h3 style={{ marginTop: 0 }}>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="soft-panel">
            <h2 style={{ fontSize: '30px', marginBottom: '12px' }}>
              Not sure whether you need mentoring or 1:1 counselling?
            </h2>
            <p style={{ color: 'var(--muted)', maxWidth: '680px', marginBottom: '20px' }}>
              If you are navigating trauma, persistent anxiety, or clinical distress,{' '}
              <Link href="/services/individual-counselling" style={{ color: 'var(--green)', fontWeight: 600 }}>
                1:1 Individual Counselling
              </Link>{' '}
              may be more appropriate. You are welcome to ask during your enquiry so we can clarify
              the best fit together.
            </p>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
