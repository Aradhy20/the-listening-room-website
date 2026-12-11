import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface BookingCTAProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function BookingCTA({
  eyebrow = 'Whenever you are ready',
  heading = 'Your first conversation can start here.',
  description = 'You don’t need to explain everything perfectly. Start with a simple enquiry or request a session slot — detailed intake forms are only shared after we confirm the right next step.',
}: BookingCTAProps) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="contact-banner">
          <div>
            <span className="eyebrow" style={{ color: '#f1d796' }}>
              {eyebrow}
            </span>
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link className="btn" href="/book-session">
              Request a Session <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              className="btn light"
              href="/contact"
              style={{
                background: 'transparent',
                color: '#ffffff',
                borderColor: 'rgba(255,255,255,0.45)',
              }}
            >
              General Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
