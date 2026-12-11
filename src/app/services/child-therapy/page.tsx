import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookingCTA } from '@/components/BookingCTA';
import { JsonLd } from '@/components/JsonLd';

const service = SERVICES[1];

export const metadata: Metadata = {
  title: 'Child-Focused Support & Child Therapy',
  description:
    'Specialized Child Counselling and adolescent emotional support with Ishita Jain at The Listening Room. Supporting emotions, behaviour, development, and identity.',
  alternates: { canonical: '/services/child-therapy' },
};

export default function ChildTherapyPage() {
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
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[{ label: 'Services', href: '/services' }, { label: service.name }]}
          />
          <span className="eyebrow">Child &amp; Adolescent Support</span>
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
            <span className="eyebrow">Areas of support</span>
            <h2>Helping children and adolescents feel seen and understood.</h2>
            <p>
              Ishita Jain holds specialized training in Child Counselling and works with both
              children (emotions, behaviour, and development) and adolescents (identity, pressure,
              and relationships). Specific age-group eligibility is confirmed during your initial
              enquiry.
            </p>
          </div>

          <div className="cards-2">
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
          <div className="cards-2">
            <div className="card">
              <span className="eyebrow">Parent &amp; Guardian Involvement</span>
              <h2 style={{ fontSize: '28px', margin: '10px 0 12px' }}>
                How initial discussions work
              </h2>
              <p>
                Enquiries for child-focused support begin with a conversation with the parent or
                guardian to understand the child’s context, needs, and whether this support is
                appropriate before any session begins.
              </p>
            </div>

            <div className="card" style={{ background: 'var(--sage-soft)' }}>
              <span className="eyebrow">Safeguarding &amp; Scope</span>
              <h2 style={{ fontSize: '28px', margin: '10px 0 12px' }}>
                Privacy &amp; important notice
              </h2>
              <p>
                Child-focused counselling prioritizes emotional safety, age-appropriate
                confidentiality, and safeguarding. This service does not replace emergency care,
                psychiatric evaluation, or specialist medical treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA
        heading="Reaching out for your child or teen?"
        description="Start with a gentle enquiry to ask about suitability, age focus, and how parent/guardian discussions work."
      />
    </>
  );
}
