import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function MobileStickyCTA() {
  return (
    <Link className="btn mobile-cta" href="/book-session">
      Request a session <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
