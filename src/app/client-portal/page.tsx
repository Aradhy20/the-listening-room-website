'use client';

import { useState, type FormEvent } from 'react';
import { Lock, Calendar, FileText, ShieldCheck, ArrowUpRight, LogOut } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SITE } from '@/data/site';

export default function ClientPortalPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState('demo-client@example.com');

  const handleDemoSignIn = (e: FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Client Portal (Prototype)' }]} />
          <span className="badge demo" style={{ marginBottom: '10px' }}>
            Prototype Demonstration · Sample Data Only
          </span>
          <h1>Private Client Portal (Demo)</h1>
          <p>
            A visual prototype showing how confirmed clients could view upcoming appointments,
            Stage 2 intake links, and practice documents once a secure practice-management
            integration is approved.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '880px' }}>
          {!signedIn ? (
            <form
              className="card form-grid"
              style={{ maxWidth: '480px', marginInline: 'auto' }}
              onSubmit={handleDemoSignIn}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '24px' }}>Client Portal Sign-In (Preview)</h2>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>
                This prototype does not store real client accounts or clinical records. Click below
                to preview the client portal layout with sample data.
              </p>
              <div className="field">
                <label htmlFor="portal-email">Demo Email</label>
                <input
                  id="portal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn">
                Preview Client Portal
              </button>
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <span className="eyebrow">Sample Client View</span>
                  <h2 style={{ fontSize: '28px' }}>Welcome back (Demo Preview)</h2>
                </div>
                <button type="button" className="btn light sm" onClick={() => setSignedIn(false)}>
                  <LogOut size={15} aria-hidden="true" /> Exit Demo
                </button>
              </div>

              <div className="cards-2">
                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Calendar size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <h3 style={{ margin: 0 }}>Upcoming Sample Session</h3>
                  </div>
                  <p style={{ marginBottom: '8px' }}>
                    <strong>1:1 Individual Counselling (Online)</strong>
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--muted)' }}>
                    Sample Slot: Wednesday, Dec 16 · 5:00 PM IST (Illustration only)
                  </p>
                </div>

                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <FileText size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <h3 style={{ margin: 0 }}>Consent &amp; Stage 2 Intake</h3>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '14px' }}>
                    Access the official Client Consent &amp; Intake Form managed externally.
                  </p>
                  <a
                    className="btn light sm"
                    href={SITE.bookingFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Intake Form <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="card" style={{ background: 'var(--sage-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                  <h3 style={{ margin: 0 }}>Clinical Data Boundary</h3>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>
                  In production, sensitive clinical records, session notes, and consent archives
                  should live inside an encrypted, compliant practice-management system rather than
                  a marketing website database.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
