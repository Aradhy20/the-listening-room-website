'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, FileText } from 'lucide-react';
import { ARTICLES, RESOURCE_CATEGORIES } from '@/data/resources';

export function ResourceExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '420px' }}>
          <Search
            size={16}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--muted)',
            }}
          />
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles by topic or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '11px 14px 11px 40px',
              borderRadius: '9999px',
              border: '1px solid var(--line)',
              background: 'var(--paper)',
              fontFamily: 'inherit',
              fontSize: '14.5px',
            }}
          />
        </div>

        <Link className="btn light sm" href="/resources/worksheets">
          <FileText size={15} aria-hidden="true" /> Printable Reflection Worksheets
        </Link>
      </div>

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

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '42px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>No matching articles found</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            className="btn light sm"
            style={{ marginInline: 'auto' }}
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="cards-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              <Link
                href={`/resources/${article.slug}`}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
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
                    <span style={{ color: 'var(--muted)', fontWeight: 500 }}>
                      {article.readingTime}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '23px', margin: '12px 0 10px' }}>{article.title}</h2>
                  <p
                    style={{
                      fontSize: '14.5px',
                      color: 'var(--muted)',
                      margin: '0 0 18px',
                      flex: 1,
                    }}
                  >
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
      )}
    </div>
  );
}
