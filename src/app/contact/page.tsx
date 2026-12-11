import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Instagram, Mail, Phone, ShieldAlert, ClipboardList } from 'lucide-react';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Session Enquiry',
  description:
    'Start with a simple Stage 1 general enquiry at The Listening Room, or review how Stage 2 Client Consent & Intake works.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <span className="eyebrow">Two-stage booking journey</span>
          <h1>Take the first step, at your own pace.</h1>
          <p>
            Even if it’s just to ask a question, you can start with a short general enquiry (Stage
            1). Detailed client intake (Stage 2) is only shared once we confirm the next step.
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
                  Stage 1 · Request a Time
                </span>
                <h2 style={{ color: '#ffffff', fontSize: '28px', margin: '10px 0 12px' }}>
                  Prefer to pick a preferred slot?
                </h2>
                <p style={{ color: '#e6ede7', marginBottom: '20px' }}>
                  Use our interactive appointment request flow to select a service, preferred date,
                  and time window.
                </p>
                <Link
                  className="btn"
                  href="/book-session"
                  style={{ background: 'var(--cream)', color: 'var(--ink)', alignSelf: 'start' }}
                >
                  Open Session Request <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <ClipboardList size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                  <span className="badge pending">Stage 2 · After Confirmation</span>
                </div>
                <h2 style={{ fontSize: '22px', marginBottom: '10px' }}>
                  Client Consent &amp; Intake Form
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '14px' }}>
                  The existing Google Form collects full name, age, gender, contact details, and
                  emergency contact information for confirmed clients. It is intended for Stage 2
                  onboarding after you and Ishita confirm suitability.
                </p>
                <a
                  className="btn light sm"
                  href={SITE.bookingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Stage 2 Intake Form <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="card">
                <h2 style={{ fontSize: '22px', marginBottom: '14px' }}>Direct Contact Details</h2>
                <div style={{ display: 'grid', gap: '12px', fontSize: '14.5px' }}>
                  <a
                    href={`mailto:${SITE.email}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
                  >
                    <Mail size={17} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.email}</span>
                  </a>
                  <a
                    href={`tel:${SITE.phone}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
                  >
                    <Phone size={17} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.phone}</span>
                  </a>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
                  >
                    <Instagram size={17} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <span>{SITE.instagramHandle} (DM to enquire)</span>
                  </a>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '12.5px', marginTop: '14px' }}>
                  Note: Direct email and phone display are pending final client confirmation.
                </p>
              </div>

              <div className="card" style={{ background: 'var(--sage-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <ShieldAlert size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '18px' }}>Not an emergency service</h3>
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--muted)' }}>
                  If you or someone near you is in immediate danger or experiencing a mental health
                  crisis, please contact local emergency services or a 24/7 crisis helpline right
                  away.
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
