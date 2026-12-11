import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookingCTA } from '@/components/BookingCTA';

export const metadata: Metadata = {
  title: 'Counselling & Support Services',
  description:
    'Explore verified services at The Listening Room: 1:1 Individual Counselling, Child-Focused Support, and Accessible Mentoring with Ishita Jain. Online sessions available.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <span className="eyebrow">Ways to connect</span>
          <h1>Support that starts with listening.</h1>
          <p>
            The Listening Room offers 1:1 individual counselling, child-focused support, and
            accessible mentoring. {SITE.sessionFormat}.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div style={{ display: 'grid', gap: '28px' }}>
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="card"
                style={{ padding: '36px' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '20px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ maxWidth: '680px' }}>
                    <span className="eyebrow">Service</span>
                    <h2 style={{ fontSize: '34px', margin: '10px 0 12px' }}>{service.name}</h2>
                    <p style={{ color: 'var(--muted)', fontSize: '16px', margin: '0 0 16px' }}>
                      {service.summary}
                    </p>
                    <p style={{ fontSize: '14.5px', color: 'var(--ink)', margin: '0 0 18px' }}>
                      <strong>Who it may support:</strong> {service.whoItSupports}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <Link className="btn" href={service.href}>
                      View Full Details <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a
                      className="btn light"
                      href={SITE.bookingFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enquire <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--line)',
                    paddingTop: '20px',
                    marginTop: '8px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '16px',
                  }}
                >
                  {service.focusAreas.slice(0, 3).map((area) => (
                    <div key={area.title}>
                      <h3 style={{ fontSize: '18px', margin: '0 0 4px' }}>{area.title}</h3>
                      <p style={{ fontSize: '13.5px', color: 'var(--muted)', margin: 0 }}>
                        {area.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
