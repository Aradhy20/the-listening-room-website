'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export function HomeHeroClient() {
  const { t } = useLanguage();

  return (
    <div>
      {t.languageNotice && (
        <div
          role="note"
          style={{
            background: 'var(--sage-soft)',
            border: '1px solid var(--sage)',
            borderRadius: '12px',
            padding: '10px 14px',
            fontSize: '12.5px',
            color: 'var(--ink)',
            marginBottom: '18px',
          }}
        >
          {t.languageNotice}
        </div>
      )}
      <span className="eyebrow">{t.hero.eyebrow}</span>
      <h1>
        {t.hero.titleStart}
        <em>{t.hero.titleAccent}</em>
      </h1>
      <p className="lead">{t.hero.lead}</p>
      <div className="actions">
        <Link className="btn" href="/book-session">
          {t.hero.primaryCta} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <Link className="btn light" href="/services">
          {t.hero.secondaryCta}
        </Link>
        <Link className="btn light" href="/find-support">
          {t.hero.finderCta}
        </Link>
      </div>
    </div>
  );
}
