import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/site';

interface BookingCTAProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function BookingCTA({
  eyebrow = 'Whenever you are ready',
  heading = 'Your first conversation can start here.',
  description = 'You don’t need to explain everything perfectly. Reach out with a question, explore what feels right, and take the first step at your own pace.',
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
            <a
              className="btn"
              href={SITE.bookingFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Session <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link
              className="btn light"
              href="/contact"
              style={{
                background: 'transparent',
                color: '#ffffff',
                borderColor: 'rgba(255,255,255,0.45)',
              }}
            >
              Contact Options
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
