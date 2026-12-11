import Link from 'next/link';
import { Instagram, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/site';

export function Footer() {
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
            <h3>Practice</h3>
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
            </ul>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li>
                <Link href="/resources">Resources &amp; Insights</Link>
              </li>
              <li>
                <Link href="/faqs">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/contact">Contact &amp; Enquiry</Link>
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
            <h3>Connect</h3>
            <ul>
              <li>
                <a
                  href={SITE.bookingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Session Enquiry Form <ArrowUpRight size={14} aria-hidden="true" />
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
          <p style={{ margin: 0 }}>
            This website shares general educational information and is not an emergency service or
            crisis intervention helpline. If you or someone you know is in immediate danger or
            experiencing a mental health emergency, please contact your local emergency services or a
            verified crisis helpline immediately. Please do not share sensitive clinical histories in
            a general enquiry form.
          </p>
        </div>
      </div>
    </footer>
  );
}
