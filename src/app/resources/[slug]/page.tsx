import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '@/data/resources';
import { SITE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookingCTA } from '@/components/BookingCTA';
import { JsonLd } from '@/components/JsonLd';
import { ArticleActions } from '@/components/ArticleActions';

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/resources/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${SITE.url}${article.image}`,
    author: {
      '@type': 'Person',
      name: SITE.therapistName,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <article>
        <section className="page-hero">
          <div className="wrap" style={{ maxWidth: '820px' }}>
            <Breadcrumbs
              items={[{ label: 'Resources', href: '/resources' }, { label: article.category }]}
            />
            <span className="eyebrow">
              {article.category} · {article.readingTime} · {article.publishedAt}
            </span>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
            <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '14px', marginBottom: '16px' }}>
              By {SITE.therapistName} ({SITE.title}) · {SITE.name}
            </p>
            <ArticleActions title={article.title} />
          </div>
        </section>

        <section className="section white">
          <div className="wrap" style={{ maxWidth: '820px' }}>
            <div
              style={{
                position: 'relative',
                aspectRatio: '16 / 10',
                borderRadius: '22px',
                overflow: 'hidden',
                marginBottom: '36px',
                background: 'var(--sage)',
              }}
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 820px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'grid', gap: '32px' }}>
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      style={{
                        color: 'var(--muted)',
                        fontSize: '17px',
                        lineHeight: 1.75,
                        margin: '0 0 14px',
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div
              style={{
                background: 'var(--sage-soft)',
                borderRadius: '22px',
                padding: '28px',
                marginTop: '36px',
              }}
            >
              <h2 style={{ fontSize: '22px', marginBottom: '12px' }}>Gentle Takeaways</h2>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '20px',
                  display: 'grid',
                  gap: '8px',
                  color: 'var(--ink)',
                }}
              >
                {article.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--line)',
                marginTop: '36px',
                paddingTop: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <Link className="btn light sm" href="/resources">
                <ArrowLeft size={15} aria-hidden="true" /> All Resources
              </Link>
              {article.instagramUrl && (
                <a
                  className="btn light sm"
                  href={article.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Original Post on Instagram <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>

            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '24px' }}>
              Educational note: This article is intended for general mental health awareness and
              self-reflection. It is not a substitute for individual psychological assessment,
              diagnosis, or emergency care.
            </p>
          </div>
        </section>
      </article>

      <section className="section">
        <div className="wrap">
          <h2 style={{ fontSize: '30px', marginBottom: '22px' }}>More reflections</h2>
          <div className="cards-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/resources/${item.slug}`}
                className="card"
                style={{ textDecoration: 'none' }}
              >
                <span className="eyebrow">{item.category}</span>
                <h3 style={{ margin: '10px 0 8px' }}>{item.title}</h3>
                <p>{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
