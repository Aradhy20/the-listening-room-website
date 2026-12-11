import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: '640px', padding: '48px 0' }}>
        <span className="eyebrow">Page not found</span>
        <h1 style={{ fontSize: 'clamp(36px, 5vw, 52px)', margin: '14px 0 16px' }}>
          This page isn’t here, but you’re still in the right place.
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '17px', marginBottom: '28px' }}>
          The link you followed may have moved or no longer exists. You can return to the home
          page, explore available services, or reach out with a question.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link className="btn" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> Return Home
          </Link>
          <Link className="btn light" href="/services">
            Explore Services
          </Link>
          <Link className="btn light" href="/contact">
            Contact &amp; Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
