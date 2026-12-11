'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/data/site';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="The Listening Room Home">
          <span className="flower" aria-hidden="true">
            ✿
          </span>
          <span>{SITE.name}</span>
        </Link>

        <nav className="navlinks" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-link"
            aria-label="Follow The Listening Room on Instagram"
          >
            <Instagram size={18} aria-hidden="true" />
          </a>

          <a
            className="btn sm nav-cta-desktop"
            href={SITE.bookingFormUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Session <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
                <span className="flower" aria-hidden="true">
                  ✿
                </span>
                <span>{SITE.name}</span>
              </Link>
              <button
                type="button"
                className="menu-toggle"
                style={{ display: 'inline-flex' }}
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-drawer-links" aria-label="Mobile navigation links">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div style={{ display: 'grid', gap: '12px', paddingTop: '24px' }}>
            <a
              className="btn"
              href={SITE.bookingFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Session via Google Form <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="btn light"
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} aria-hidden="true" /> {SITE.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
