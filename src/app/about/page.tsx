import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SITE, CREDENTIALS, THERAPY_STANCE } from '@/data/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookingCTA } from '@/components/BookingCTA';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'About Ishita Jain',
  description:
    'Meet Ishita Jain, Counselling Psychologist and Child Therapist (M.A. in Counselling Psychology) behind The Listening Room. Learn about her training, philosophy, and approach.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.therapistName,
    jobTitle: SITE.title,
    worksFor: {
      '@type': 'Organization',
      name: SITE.name,
    },
    sameAs: [SITE.instagramUrl],
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <span className="eyebrow">About the practice</span>
          <h1>Before I hold space for you, here’s who I am.</h1>
          <p>
            I’m {SITE.therapistName} ({SITE.pronouns}) — {SITE.title}, and the founder of{' '}
            {SITE.name}.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap about-grid">
          <div className="portrait-arch">
            <Image
              src="/assets/therapist/ishita-jain-portrait.jpg"
              alt="Ishita Jain, Counselling Psychologist and Child Therapist"
              width={1080}
              height={1080}
              sizes="(max-width: 960px) 100vw, 40vw"
              style={{ width: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span className="eyebrow">Philosophy</span>
            <h2 style={{ fontSize: 'clamp(30px, 3.8vw, 42px)', margin: '12px 0 16px' }}>
              Therapy isn’t about fixing you. You are already enough.
            </h2>
            <p style={{ color: 'var(--muted)', margin: '0 0 16px' }}>
              Sometimes, it’s not that you don’t know what you’re feeling — it’s that you’ve never
              had a space to say it out loud. The Listening Room was created to be that space: a
              gentle, judgement-free place where you don’t have to explain everything perfectly,
              pretend to be “okay,” or figure everything out alone.
            </p>
            <p style={{ color: 'var(--muted)', margin: '0 0 22px' }}>
              My role isn’t to judge you or tell you how to live your life. It is to listen,
              understand, and sit alongside you as we make sense of your experiences together.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                className="btn"
                href={SITE.bookingFormUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire About a Session <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="btn light" href="/services">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Verified background</span>
            <h2>Education, training &amp; focus.</h2>
            <p>
              Details shared publicly on The Listening Room. Additional registration or academic
              details can be confirmed directly upon enquiry.
            </p>
          </div>

          <div className="cards-3">
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Education &amp; Training</h3>
              <ul
                style={{
                  margin: '12px 0 0',
                  paddingLeft: '20px',
                  color: 'var(--muted)',
                  display: 'grid',
                  gap: '8px',
                }}
              >
                {CREDENTIALS.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {CREDENTIALS.training.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 style={{ marginTop: 0 }}>Approaches Mentioned</h3>
              <ul
                style={{
                  margin: '12px 0 0',
                  paddingLeft: '20px',
                  color: 'var(--muted)',
                  display: 'grid',
                  gap: '8px',
                }}
              >
                {CREDENTIALS.approaches.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '12px' }}>
                Specific application and scope can be discussed during your initial enquiry.
              </p>
            </div>

            <div className="card">
              <h3 style={{ marginTop: 0 }}>Practice Focus</h3>
              <ul
                style={{
                  margin: '12px 0 0',
                  paddingLeft: '20px',
                  color: 'var(--muted)',
                  display: 'grid',
                  gap: '8px',
                }}
              >
                {CREDENTIALS.experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who I work with</span>
            <h2>Different stages. Different struggles. Same need to be heard.</h2>
          </div>

          <div className="cards-3">
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Children</h3>
              <p>Supporting emotions, behaviour, and development in an age-aware, gentle way.</p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Adolescents</h3>
              <p>Navigating identity, academic or social pressure, and changing relationships.</p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Adults</h3>
              <p>Managing stress, emotional overwhelm, anxiety, boundaries, and life transitions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Commitment to clients</span>
            <h2>What you can expect in this space.</h2>
          </div>

          <div className="cards-2">
            <div className="card">
              <h3 style={{ marginTop: 0 }}>What therapy with me won’t be</h3>
              <ul
                style={{
                  margin: '14px 0 0',
                  padding: 0,
                  listStyle: 'none',
                  display: 'grid',
                  gap: '10px',
                  color: 'var(--muted)',
                }}
              >
                {THERAPY_STANCE.wontBe.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ background: 'var(--sage-soft)' }}>
              <h3 style={{ marginTop: 0 }}>What therapy with me will be</h3>
              <ul
                style={{
                  margin: '14px 0 0',
                  padding: 0,
                  listStyle: 'none',
                  display: 'grid',
                  gap: '10px',
                  color: 'var(--ink)',
                }}
              >
                {THERAPY_STANCE.willBe.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--green)', flexShrink: 0 }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
