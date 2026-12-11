import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { FAQS } from '@/data/faqs';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { BookingCTA } from '@/components/BookingCTA';
import { JsonLd } from '@/components/JsonLd';

const service = SERVICES[0];

export const metadata: Metadata = {
  title: '1:1 Individual Counselling',
  description:
    '1:1 Individual Counselling with Ishita Jain at The Listening Room for anxiety, overthinking, stress, burnout, self-esteem, relationship challenges, and life transitions.',
  alternates: { canonical: '/services/individual-counselling' },
};

export default function IndividualCounsellingPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.summary,
    provider: {
      '@type': 'Person',
      name: SITE.therapistName,
      jobTitle: SITE.title,
    },
    areaServed: 'Online',
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[{ label: 'Services', href: '/services' }, { label: service.name }]}
          />
          <span className="eyebrow">1:1 Support</span>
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
            <span className="eyebrow">What counselling involves</span>
            <h2>Common reasons people reach out.</h2>
            <p>
              You do not need to have a crisis or a neat label to seek counselling. Here are some
              of the experiences we can explore together:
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
          <div className="section-head">
            <span className="eyebrow">How sessions work</span>
            <h2>What you can expect.</h2>
            <p>
              Introductory materials from The Listening Room mention Cognitive Behavioural Therapy
              (CBT), Solution-Focused Brief Therapy (SFBT), and trauma-informed practice.{' '}
              {SITE.sessionFormat}.
            </p>
          </div>

          <div className="soft-panel">
            <div className="steps">
              {service.process.map((step, i) => (
                <div className="step" key={step}>
                  <div className="step-num">0{i + 1}</div>
                  <h3>{i === 0 ? 'Reach out' : i === 1 ? 'Initial conversation' : 'Begin at your pace'}</h3>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>

          <p style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '20px' }}>
            Note: Therapy is a collaborative, reflective process and does not guarantee specific
            outcomes. It is not an emergency or crisis service.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Counselling FAQs</h2>
          </div>
          <FAQAccordion items={FAQS.slice(0, 4)} />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
