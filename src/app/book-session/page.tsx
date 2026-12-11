'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle2, ArrowRight, ArrowLeft, Globe, Info } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';

const SAMPLE_DATES = [
  { id: '2026-12-14', label: 'Mon, Dec 14', slots: ['11:00 AM', '04:00 PM', '06:00 PM'] },
  { id: '2026-12-15', label: 'Tue, Dec 15', slots: ['10:30 AM', '03:00 PM'] },
  { id: '2026-12-16', label: 'Wed, Dec 16', slots: ['12:00 PM', '05:00 PM', '06:30 PM'] },
  { id: '2026-12-17', label: 'Thu, Dec 17', slots: ['11:00 AM', '04:30 PM'] },
  { id: '2026-12-18', label: 'Fri, Dec 18', slots: ['10:00 AM', '02:30 PM', '05:30 PM'] },
];

export default function BookSessionPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [selectedDate, setSelectedDate] = useState(SAMPLE_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(SAMPLE_DATES[0].slots[0]);
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) setTimezone(tz);
    } catch {
      // keep default
    }
  }, []);

  const currentDay = SAMPLE_DATES.find((d) => d.id === selectedDate) ?? SAMPLE_DATES[0];

  const handleConfirm = () => {
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError(null);
    setConfirmedRef(`DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
    setStep(4);
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Request a Session' }]} />
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <span className="badge demo">Interactive Demo · Sample Availability</span>
            <span className="badge">{SITE.sessionFormat}</span>
          </div>
          <h1>Request a Session</h1>
          <p>
            Select a service, preferred date, and sample time slot. Note: Live calendar
            availability is not yet connected — this demo previews the booking experience before
            connecting a scheduling provider.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '880px' }}>
          <div
            role="note"
            style={{
              background: 'var(--sage-soft)',
              border: '1px solid var(--sage)',
              borderRadius: '16px',
              padding: '14px 18px',
              display: 'flex',
              gap: '10px',
              alignItems: 'flex-start',
              marginBottom: '28px',
              fontSize: '14px',
            }}
          >
            <Info size={18} style={{ color: 'var(--green)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Demo Notice:</strong> Time slots below are sample placeholders and do not
              reserve a real calendar slot. To make a real enquiry today, use{' '}
              <Link href="/contact" style={{ color: 'var(--green)', fontWeight: 600 }}>
                General Enquiry
              </Link>{' '}
              or email <strong>{SITE.email}</strong>.
            </div>
          </div>

          {step < 4 && (
            <div
              style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '28px',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              {[
                { n: 1, label: '1. Service & Time' },
                { n: 2, label: '2. Contact Info' },
                { n: 3, label: '3. Review & Confirm' },
              ].map((item) => (
                <span
                  key={item.n}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    background: step === item.n ? 'var(--green)' : 'var(--paper)',
                    color: step === item.n ? '#ffffff' : 'var(--muted)',
                    border: '1px solid var(--line)',
                  }}
                >
                  {item.label}
                </span>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="card" style={{ gap: '24px' }}>
              <div>
                <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>1. Choose Service</h2>
                <div className="cards-3">
                  {SERVICES.map((svc) => {
                    const active = selectedService === svc.name;
                    return (
                      <button
                        key={svc.slug}
                        type="button"
                        onClick={() => setSelectedService(svc.name)}
                        style={{
                          textAlign: 'left',
                          padding: '18px',
                          borderRadius: '16px',
                          border: active ? '2px solid var(--green)' : '1px solid var(--line)',
                          background: active ? 'var(--sage-soft)' : 'var(--paper)',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '16px', color: 'var(--ink)' }}>
                          {svc.shortTitle}
                        </strong>
                        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                          {svc.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <h2 style={{ fontSize: '24px' }}>2. Select Preferred Date &amp; Sample Slot</h2>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      color: 'var(--muted)',
                    }}
                  >
                    <Globe size={15} aria-hidden="true" /> {timezone}
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Preferred sample dates"
                  style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}
                >
                  {SAMPLE_DATES.map((d) => {
                    const active = d.id === selectedDate;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`btn sm ${active ? '' : 'light'}`}
                        onClick={() => {
                          setSelectedDate(d.id);
                          setSelectedSlot(d.slots[0]);
                        }}
                      >
                        <Calendar size={14} aria-hidden="true" /> {d.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="radiogroup"
                  aria-label="Sample time slots"
                  style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
                >
                  {currentDay.slots.map((slot) => {
                    const active = slot === selectedSlot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`btn sm ${active ? '' : 'light'}`}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        <Clock size={14} aria-hidden="true" /> {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--line)',
                  paddingTop: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <span style={{ fontSize: '13.5px', color: 'var(--muted)' }}>
                  Session Format: <strong>Online</strong> (in-person availability not confirmed)
                </span>
                <button type="button" className="btn" onClick={() => setStep(2)}>
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="card" style={{ gap: '18px' }}>
              <h2 style={{ fontSize: '24px' }}>Minimal Contact Details</h2>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
                Please share only basic contact details. Do not include medical or trauma histories.
              </p>

              {error && <div className="field-error">{error}</div>}

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="book-name">Your Name *</label>
                  <input
                    id="book-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First and last name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="book-email">Email Address *</label>
                  <input
                    id="book-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="book-phone">Phone / WhatsApp (optional)</label>
                  <input
                    id="book-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Optional"
                  />
                </div>
                <div className="field">
                  <label htmlFor="book-note">Brief Note (optional, non-clinical)</label>
                  <textarea
                    id="book-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Any scheduling question or preference..."
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <button type="button" className="btn light" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                      setError('Please enter your name and a valid email address.');
                      return;
                    }
                    setError(null);
                    setStep(3);
                  }}
                >
                  Review Request <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card" style={{ gap: '18px' }}>
              <h2 style={{ fontSize: '24px' }}>Review Demo Booking Request</h2>
              <div
                style={{
                  background: 'var(--paper)',
                  borderRadius: '16px',
                  padding: '20px',
                  display: 'grid',
                  gap: '10px',
                  fontSize: '15px',
                }}
              >
                <div>
                  <strong>Service:</strong> {selectedService}
                </div>
                <div>
                  <strong>Sample Date &amp; Time:</strong> {currentDay.label} at {selectedSlot} (
                  {timezone})
                </div>
                <div>
                  <strong>Format:</strong> Online session
                </div>
                <div>
                  <strong>Name:</strong> {name}
                </div>
                <div>
                  <strong>Email:</strong> {email}
                </div>
                {phone && (
                  <div>
                    <strong>Phone:</strong> {phone}
                  </div>
                )}
              </div>

              <p style={{ fontSize: '13.5px', color: 'var(--muted)' }}>
                <strong>Rescheduling &amp; Cancellation Policy:</strong> Specific notice-window
                terms are shared directly upon confirmation (pending client confirmation).
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <button type="button" className="btn light" onClick={() => setStep(2)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={handleConfirm}>
                  Confirm Demo Request <CheckCircle2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="card" style={{ background: 'var(--sage-soft)', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--green)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '28px' }}>Demo Request Previewed ({confirmedRef})</h2>
              </div>
              <p>
                This demonstrates the booking confirmation screen. Because a live scheduling
                provider is not yet connected, no real appointment has been booked.
              </p>
              <p style={{ fontSize: '14.5px', color: 'var(--muted)' }}>
                <strong>Next in production (Stage 2):</strong> Once Ishita confirms availability,
                clients receive the official{' '}
                <a
                  href={SITE.bookingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--green)', fontWeight: 600 }}
                >
                  Client Consent &amp; Intake Form
                </a>
                .
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link className="btn" href="/contact">
                  Send Real Enquiry
                </Link>
                <button
                  type="button"
                  className="btn light"
                  onClick={() => {
                    setStep(1);
                    setConfirmedRef(null);
                  }}
                >
                  Restart Demo
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
