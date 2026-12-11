import type { Metadata } from 'next';
import { ArrowUpRight, Instagram, Mail, Phone, ShieldAlert } from 'lucide-react';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Session Enquiry',
  description:
    'Enquire about 1:1 counselling, child-focused support, or mentoring with Ishita Jain at The Listening Room via the official Google Form, email, phone, or Instagram.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <span className="eyebrow">Let’s connect</span>
          <h1>Take the first step, at your own pace.</h1>
          <p>
            Even if it’s just to ask a question, I’m here. Reach out through the official booking
            form, email, phone, or Instagram DM.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="cards-2" style={{ alignItems: 'start', gap: '36px' }}>
            <div style={{ display: 'grid', gap: '20px' }}>
              <div
                className="card"
                style={{ background: 'var(--green)', color: '#ffffff', borderColor: 'transparent' }}
              >
                <span className="eyebrow" style={{ color: '#f1d796' }}>
                  Primary Booking Method
                </span>
                <h2 style={{ color: '#ffffff', fontSize: '30px', margin: '10px 0 12px' }}>
                  Official Session Enquiry Form
                </h2>
                <p style={{ color: '#e6ede7', marginBottom: '22px' }}>
                  The Listening Room uses a Google Form (linked directly from Instagram) to receive
                  new session enquiries.
                </p>
                <a
                  className="btn"
                  href={SITE.bookingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: 'var(--cream)', color: 'var(--ink)', alignSelf: 'start' }}
                >
                  Open Booking Form <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="card">
                <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Direct Contact Details</h2>
                <div style={{ display: 'grid', gap: '14px', fontSize: '15px' }}>
                  <a
                    href={`mailto:${SITE.email}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textDecoration: 'none',
                    }}
                  >
                    <Mail size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.email}</span>
                  </a>
                  <a
                    href={`tel:${SITE.phone}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textDecoration: 'none',
                    }}
                  >
                    <Phone size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.phone}</span>
                  </a>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textDecoration: 'none',
                    }}
                  >
                    <Instagram size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.instagramHandle} (DM to enquire)</span>
                  </a>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '13.5px', marginTop: '16px' }}>
                  {SITE.sessionFormat}. Working hours and response times can be confirmed directly
                  upon enquiry.
                </p>
              </div>

              <div className="card" style={{ background: 'var(--sage-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <ShieldAlert size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '19px' }}>Not an emergency service</h3>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--muted)' }}>
                  If you or someone near you is in immediate danger or experiencing a mental health
                  crisis, please contact local emergency services or a dedicated 24/7 crisis
                  helpline right away rather than waiting for an email or form reply.
                </p>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
