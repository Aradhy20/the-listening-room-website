'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram, ArrowUpRight, Globe } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLanguage } from '@/components/LanguageProvider';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/find-support', label: t.nav.findSupport },
    { href: '/resources', label: t.nav.resources },
    { href: '/faqs', label: t.nav.faqs },
    { href: '/contact', label: t.nav.contact },
  ];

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
          {navItems.map((link) => {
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
          <button
            type="button"
            className="lang-toggle"
            aria-label={locale === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
            onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
            title="Switch between English and Hindi"
          >
            <Globe size={14} aria-hidden="true" />
            <span>{locale === 'en' ? 'EN / हिं' : 'हिन्दी / EN'}</span>
          </button>

          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-link"
            aria-label="Follow The Listening Room on Instagram"
          >
            <Instagram size={18} aria-hidden="true" />
          </a>

          <Link className="btn sm nav-cta-desktop" href="/book-session">
            {t.nav.bookSession} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>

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
              {navItems.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link href="/features" onClick={() => setMenuOpen(false)}>
                {t.nav.features}
              </Link>
            </nav>
          </div>

          <div style={{ display: 'grid', gap: '12px', paddingTop: '24px' }}>
            <Link className="btn" href="/book-session" onClick={() => setMenuOpen(false)}>
              {t.nav.bookSession} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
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
