'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, CheckCircle2 } from 'lucide-react';
import { SITE } from '@/data/site';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('1:1 Individual Counselling');
  const [preferredMethod, setPreferredMethod] = useState('Email');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief note or question (at least 10 characters).';
    }
    if (!consent) {
      next.consent = 'Please confirm that you understand how this enquiry is handled.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = encodeURIComponent(`[The Listening Room Enquiry] ${category} — ${name.trim()}`);
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : 'Phone: Not provided',
        `Enquiry Category: ${category}`,
        `Preferred Contact Method: ${preferredMethod}`,
        '',
        'Message:',
        message.trim(),
      ].join('\n'),
    );

    const mailtoUrl = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <div
      style={{
        background: 'var(--cream)',
        border: '1px solid var(--line)',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Send a General Enquiry</h2>
      <p style={{ color: 'var(--muted)', fontSize: '14.5px', margin: '0 0 22px' }}>
        Please keep your message brief and avoid sharing sensitive clinical histories here. To
        protect your privacy, this form prepares an email draft to{' '}
        <strong>{SITE.email}</strong> rather than storing data on a public server.
      </p>

      {preparedMailto ? (
        <div
          role="status"
          style={{
            background: 'var(--sage-soft)',
            border: '1px solid var(--sage)',
            borderRadius: '18px',
            padding: '22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <CheckCircle2 size={20} style={{ color: 'var(--green)' }} aria-hidden="true" />
            <strong style={{ fontSize: '16px' }}>Email draft prepared</strong>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '14.5px', margin: '0 0 16px' }}>
            Your email app should open with your enquiry addressed to {SITE.email}. If it did not
            open automatically, you can click below or use the official Google Form.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a className="btn sm" href={preparedMailto}>
              <Mail size={15} aria-hidden="true" /> Open Email Draft
            </a>
            <a
              className="btn light sm"
              href={SITE.bookingFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Use Google Form Instead <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn light sm"
              onClick={() => setPreparedMailto(null)}
            >
              Edit Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form className="form-grid" onSubmit={handleSubmit} noValidate>
          <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
            <label htmlFor="website-field">Website</label>
            <input
              id="website-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="enquiry-name">Name *</label>
            <input
              id="enquiry-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <div className="field-error">{errors.name}</div>}
          </div>

          <div className="field">
            <label htmlFor="enquiry-email">Email *</label>
            <input
              id="enquiry-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="field">
            <label htmlFor="enquiry-phone">Contact Number (optional)</label>
            <input
              id="enquiry-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Optional phone or WhatsApp number"
            />
          </div>

          <div className="field">
            <label htmlFor="enquiry-category">General Enquiry Category</label>
            <select
              id="enquiry-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="1:1 Individual Counselling">1:1 Individual Counselling</option>
              <option value="Child-Focused Support">Child-Focused Support</option>
              <option value="Accessible Mentoring">Accessible Mentoring</option>
              <option value="General Question">General Question</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="enquiry-method">Preferred Contact Method</label>
            <select
              id="enquiry-method"
              value={preferredMethod}
              onChange={(e) => setPreferredMethod(e.target.value)}
            >
              <option value="Email">Email</option>
              <option value="Phone Call">Phone Call</option>
              <option value="Instagram DM">Instagram DM</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="enquiry-message">Message *</label>
            <textarea
              id="enquiry-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a brief question or what kind of support you are exploring..."
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <div className="field-error">{errors.message}</div>}
          </div>

          <div className="field">
            <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontWeight: 400 }}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                style={{ width: 'auto', marginTop: '4px' }}
              />
              <span style={{ fontSize: '13.5px', color: 'var(--muted)' }}>
                I understand this form is for general session enquiries only (not emergency support)
                and agree to share these details via email to receive a response.
              </span>
            </label>
            {errors.consent && <div className="field-error">{errors.consent}</div>}
          </div>

          <button type="submit" className="btn">
            <Mail size={16} aria-hidden="true" /> Prepare Email Enquiry
          </button>
        </form>
      )}
    </div>
  );
}
