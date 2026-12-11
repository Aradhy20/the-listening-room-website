import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/site';

export function MobileStickyCTA() {
  return (
    <a
      className="btn mobile-cta"
      href={SITE.bookingFormUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Enquire about a session <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
