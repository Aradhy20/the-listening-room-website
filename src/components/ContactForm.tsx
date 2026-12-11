'use client';

import { useState, type FormEvent } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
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
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceId: string;
    mailtoUrl: string;
  } | null>(null);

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setServerError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          category,
          preferredMethod,
          message,
          consent,
          website: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Unable to process enquiry. Please try again.');
        return;
      }

      const subject = encodeURIComponent(`[The Listening Room Enquiry] ${category} — ${name.trim()}`);
      const body = encodeURIComponent(
        [
          `Reference: ${data.referenceId}`,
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

      setSubmissionResult({
        referenceId: data.referenceId,
        mailtoUrl: `mailto:${SITE.email}?subject=${subject}&body=${body}`,
      });
    } catch {
      setServerError('Network error while validating enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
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
      <span className="badge" style={{ marginBottom: '12px' }}>
        Stage 1 · General Enquiry
      </span>
      <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Send a Brief Enquiry</h2>
      <p style={{ color: 'var(--muted)', fontSize: '14.5px', margin: '0 0 22px' }}>
        Please do not share diagnoses, trauma histories, or sensitive clinical information here.
        Detailed intake is only shared in Stage 2 after confirming next steps.
      </p>

      {serverError && (
        <div
          role="alert"
          style={{
            background: '#fdf2f2',
            border: '1px solid #f5c2c2',
            color: '#9e2a2b',
            padding: '12px 14px',
            borderRadius: '12px',
            marginBottom: '16px',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            fontSize: '14px',
          }}
        >
          <AlertCircle size={17} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {submissionResult ? (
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
            <strong style={{ fontSize: '16px' }}>
              Enquiry Validated ({submissionResult.referenceId})
            </strong>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '14.5px', margin: '0 0 16px' }}>
            Your Stage 1 enquiry passed validation. Because an automated email provider is not yet
            connected in this demo environment, please send your prepared email to{' '}
            <strong>{SITE.email}</strong> or message <strong>{SITE.instagramHandle}</strong> so
            Ishita receives it directly.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a className="btn sm" href={submissionResult.mailtoUrl}>
              <Mail size={15} aria-hidden="true" /> Send Prepared Email
            </a>
            <button
              type="button"
              className="btn light sm"
              onClick={() => setSubmissionResult(null)}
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
                I understand this is a Stage 1 general enquiry only (not emergency support) and I
                will not include sensitive clinical details.
              </span>
            </label>
            {errors.consent && <div className="field-error">{errors.consent}</div>}
          </div>

          <button type="submit" className="btn" disabled={submitting}>
            <Mail size={16} aria-hidden="true" />{' '}
            {submitting ? 'Validating enquiry...' : 'Submit General Enquiry'}
          </button>
        </form>
      )}
    </div>
  );
}
