'use client';

import Link from 'next/link';
import { Instagram, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLanguage } from '@/components/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-col">
            <Link className="brand" href="/" style={{ marginBottom: '12px' }}>
              <span className="flower" aria-hidden="true">
                ✿
              </span>
              <span>{SITE.name}</span>
            </Link>
            <p style={{ margin: '0 0 14px', maxWidth: '300px', lineHeight: 1.6 }}>
              {SITE.tagline} Counselling, child-focused support, and mentoring with{' '}
              {SITE.therapistName} ({SITE.title}).
            </p>
            <p style={{ margin: 0, fontSize: '12.5px' }}>{SITE.sessionFormat}</p>
          </div>

          <div className="footer-col">
            <h3>{t.footer.practice}</h3>
            <ul>
              <li>
                <Link href="/about">About Ishita</Link>
              </li>
              <li>
                <Link href="/services">All Services</Link>
              </li>
              <li>
                <Link href="/services/individual-counselling">1:1 Counselling</Link>
              </li>
              <li>
                <Link href="/services/child-therapy">Child-Focused Support</Link>
              </li>
              <li>
                <Link href="/services/mentoring">Mentoring</Link>
              </li>
              <li>
                <Link href="/find-support">Guided Support Finder</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t.footer.explore}</h3>
            <ul>
              <li>
                <Link href="/resources">Resources &amp; Insights</Link>
              </li>
              <li>
                <Link href="/resources/worksheets">Printable Worksheets</Link>
              </li>
              <li>
                <Link href="/book-session">Request a Session</Link>
              </li>
              <li>
                <Link href="/faqs">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/features">Client Platform Demo</Link>
              </li>
              <li>
                <Link href="/client-portal">Client Portal (Demo)</Link>
              </li>
              <li>
                <Link href="/admin">Admin Dashboard</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/disclaimer">Disclaimer</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t.footer.connect}</h3>
            <ul>
              <li>
                <Link
                  href="/contact"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  General Enquiry (Stage 1) <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <a
                  href={SITE.bookingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Stage 2 Intake Form <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Instagram size={14} aria-hidden="true" /> {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Mail size={14} aria-hidden="true" /> {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Phone size={14} aria-hidden="true" /> {SITE.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="disclaimer-box">
          <p style={{ margin: '0 0 8px' }}>
            © {new Date().getFullYear()} {SITE.name} · {SITE.therapistName}.
          </p>
          <p style={{ margin: 0 }}>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
