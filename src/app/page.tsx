import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Heart, Sprout, Sun, ShieldCheck } from 'lucide-react';
import { SITE, CREDENTIALS, THERAPY_STANCE } from '@/data/site';
import { SERVICES } from '@/data/services';
import { ARTICLES } from '@/data/resources';
import { FAQS } from '@/data/faqs';
import { InstagramGallery } from '@/components/InstagramGallery';
import { FAQAccordion } from '@/components/FAQAccordion';
import { BookingCTA } from '@/components/BookingCTA';

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.therapistName} — A Space to Be Heard`,
  description: SITE.description,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const featuredArticles = ARTICLES.slice(0, 3);
  const featuredFaqs = FAQS.slice(0, 4);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="wrap hero">
        <div>
          <span className="eyebrow">A gentle space for you</span>
          <h1>
            You don’t need the perfect words. <em>Just a space to be heard.</em>
          </h1>
          <p className="lead">
            Welcome to {SITE.name} — a space where you can pause, feel heard, and begin
            understanding yourself a little better. Support for children, adolescents, and young
            adults navigating emotional difficulties, anxiety, stress, overthinking, self-esteem,
            and personal growth.
          </p>
          <div className="actions">
            <a
              className="btn"
              href={SITE.bookingFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Session <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link className="btn light" href="/services">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <Image
            src="/assets/therapist/ishita-jain-portrait.jpg"
            alt="Ishita Jain, Counselling Psychologist and Child Therapist at The Listening Room"
            width={1080}
            height={1080}
            priority
            sizes="(max-width: 960px) 100vw, 46vw"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="floating-badge" aria-hidden="true">
            🌻
          </div>
          <div className="visual-note">“A space to be heard, without judgement.”</div>
        </div>
      </section>

      {/* 2. Brand Introduction & Therapeutic Stance */}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What therapy feels like here</span>
            <h2>Therapy isn’t about fixing you. It’s about understanding you.</h2>
            <p>
              You can show up feeling confused, overwhelmed, angry, numb, hopeful, or unsure. Every
              part of your experience is welcome.
            </p>
          </div>

          <div className="cards-2">
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '26px' }}>What therapy with me won’t be</h3>
              <ul
                style={{
                  margin: '14px 0 0',
                  paddingLeft: '20px',
                  color: 'var(--muted)',
                  display: 'grid',
                  gap: '10px',
                }}
              >
                {THERAPY_STANCE.wontBe.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ background: 'var(--sage-soft)' }}>
              <h3 style={{ marginTop: 0, fontSize: '26px' }}>What therapy with me will be</h3>
              <ul
                style={{
                  margin: '14px 0 0',
                  paddingLeft: '20px',
                  color: 'var(--ink)',
                  display: 'grid',
                  gap: '10px',
                }}
              >
                {THERAPY_STANCE.willBe.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Therapist Introduction */}
      <section className="section" id="about">
        <div className="wrap about-grid">
          <div className="portrait-arch">
            <Image
              src="/assets/therapist/ishita-jain-collage.jpg"
              alt="Collage of Ishita Jain, founder of The Listening Room"
              width={1206}
              height={1608}
              sizes="(max-width: 960px) 100vw, 38vw"
              style={{ width: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span className="eyebrow">Meet your therapist</span>
            <h2 style={{ fontSize: 'clamp(34px, 4vw, 46px)', margin: '12px 0 14px' }}>
              Every story deserves a listening ear.
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-playfair), Georgia, serif',
                fontSize: '22px',
                color: 'var(--green)',
                margin: '0 0 16px',
              }}
            >
              I’m {SITE.therapistName} — {SITE.title}.
            </p>
            <p style={{ color: 'var(--muted)', margin: '0 0 16px' }}>
              With an {CREDENTIALS.education[0]} and intensive training in trauma-informed therapy
              and child counselling, I work with children, adolescents, and adults to offer a
              compassionate space where you don’t have to carry everything alone.
            </p>
            <p style={{ color: 'var(--muted)', margin: '0 0 24px' }}>
              {SITE.sessionFormat}. You are always welcome to start with a simple question before
              deciding whether to book.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link className="btn" href="/about">
                Read More About Ishita <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                className="btn light"
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {SITE.instagramHandle} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Main Counselling & Support Services */}
      <section className="section white" id="services">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Ways to connect</span>
            <h2>Support that starts with listening.</h2>
            <p>
              The Listening Room offers 1:1 counselling, child-focused support, and accessible
              mentoring. Explore each area or reach out to discuss what fits best.
            </p>
          </div>

          <div className="cards-3">
            {SERVICES.map((service, idx) => {
              const Icon = idx === 0 ? Heart : idx === 1 ? Sprout : Sun;
              return (
                <article className="card" key={service.slug}>
                  <div className="symbol" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <h3>{service.shortTitle}</h3>
                  <p style={{ flex: 1, marginBottom: '20px' }}>{service.summary}</p>
                  <Link
                    href={service.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: 'var(--green)',
                      textDecoration: 'none',
                    }}
                  >
                    Learn more <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose The Listening Room */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Why The Listening Room</span>
            <h2>Gentle, trauma-informed care without pressure.</h2>
          </div>

          <div className="cards-3">
            <div className="card">
              <div className="symbol" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <h3>Trauma-Informed Lens</h3>
              <p>
                Trained in trauma-informed therapy, with attention to emotional safety, pacing, and
                never pushing you to share more than you are ready for.
              </p>
            </div>
            <div className="card">
              <div className="symbol" aria-hidden="true">
                <Sprout size={20} />
              </div>
              <h3>Across Life Stages</h3>
              <p>
                Dedicated support for children, adolescents, and adults — meeting each person where
                they are in their emotional development.
              </p>
            </div>
            <div className="card">
              <div className="symbol" aria-hidden="true">
                <Heart size={20} />
              </div>
              <h3>Accessible &amp; Online</h3>
              <p>
                Online sessions available, with a low-pressure enquiry process where you can ask
                questions before committing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How the Counselling Process Works */}
      <section className="section white" id="process">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Taking the first step</span>
            <h2>Starting can be simple.</h2>
            <p>
              You can ask questions before making a decision. There is no pressure to have
              everything figured out.
            </p>
          </div>

          <div className="soft-panel">
            <div className="steps">
              <div className="step">
                <div className="step-num">01 / REACH OUT</div>
                <h3>Say hello</h3>
                <p>
                  Fill out the enquiry form, send an email, or DM on Instagram. A simple question is
                  enough to begin.
                </p>
              </div>
              <div className="step">
                <div className="step-num">02 / WE’LL TALK</div>
                <h3>Understand what you need</h3>
                <p>
                  Discuss the type of support, suitability, and practical details so you know what
                  to expect.
                </p>
              </div>
              <div className="step">
                <div className="step-num">03 / WE’LL BEGIN</div>
                <h3>Move at your pace</h3>
                <p>
                  Take time to decide whether the offered support feels right, and begin when you
                  feel ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="section">
        <div className="wrap">
          <blockquote className="quote-block">
            “You don’t have to impress me. You don’t have to hide your emotions. You don’t have to
            have the right words.”
          </blockquote>
          <div className="quote-by">
            A note from {SITE.therapistName} · {SITE.name}
          </div>
        </div>
      </section>

      {/* 7. Selected Instagram Content */}
      <section className="section white" id="instagram">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">From Instagram · {SITE.instagramHandle}</span>
            <h2>Thoughts worth sitting with.</h2>
            <p>
              Reflections shared on The Listening Room’s public Instagram page — on emotional
              wellbeing, boundaries, relationships, and self-compassion.
            </p>
          </div>
          <InstagramGallery limit={4} />
        </div>
      </section>

      {/* 8. Mental Wellbeing Insights */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Resources &amp; insights</span>
            <h2>Gentle reading for everyday reflection.</h2>
            <p>
              Educational articles inspired by themes explored on The Listening Room. These
              reflections are for general learning and do not replace individual assessment.
            </p>
          </div>

          <div className="cards-3">
            {featuredArticles.map((article) => (
              <article key={article.slug} className="card">
                <span className="eyebrow" style={{ marginBottom: '10px' }}>
                  {article.category}
                </span>
                <h3 style={{ marginTop: 0, fontSize: '22px' }}>{article.title}</h3>
                <p style={{ flex: 1, marginBottom: '18px' }}>{article.excerpt}</p>
                <Link
                  href={`/resources/${article.slug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: 'var(--green)',
                    textDecoration: 'none',
                  }}
                >
                  Read article <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '24px' }}>
            <Link className="btn light" href="/resources">
              Browse all resources <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQs Preview */}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Before you reach out</span>
            <h2>Questions you may be wondering about.</h2>
          </div>
          <FAQAccordion items={featuredFaqs} />
          <div style={{ marginTop: '24px' }}>
            <Link className="btn light" href="/faqs">
              View all FAQs <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Booking CTA */}
      <BookingCTA />
    </>
  );
}
