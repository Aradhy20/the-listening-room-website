'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ARTICLES, RESOURCE_CATEGORIES } from '@/data/resources';

export function ResourceExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter articles by category"
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '32px',
        }}
      >
        {RESOURCE_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              className={`btn sm ${active ? '' : 'light'}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="cards-3">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="card"
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <Link
              href={`/resources/${article.slug}`}
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 11',
                  background: 'var(--sage)',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 960px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    fontSize: '12px',
                    color: 'var(--green)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  <span>{article.category}</span>
                  <span style={{ color: 'var(--muted)', fontWeight: 500 }}>{article.readingTime}</span>
                </div>
                <h2 style={{ fontSize: '23px', margin: '12px 0 10px' }}>{article.title}</h2>
                <p style={{ fontSize: '14.5px', color: 'var(--muted)', margin: '0 0 18px', flex: 1 }}>
                  {article.excerpt}
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--green)',
                  }}
                >
                  Read article <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
