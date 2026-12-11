'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw, Compass } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';

type Recipient = 'self' | 'child' | null;
type Goal = 'counselling' | 'mentoring' | 'reading' | null;

export default function FindSupportPage() {
  const [recipient, setRecipient] = useState<Recipient>(null);
  const [goal, setGoal] = useState<Goal>(null);

  const getRecommendation = () => {
    if (recipient === 'child') {
      return {
        title: 'Child-Focused Support',
        description:
          'Explore how Ishita supports children and adolescents with emotions, behaviour, development, and navigating pressure — including how parent/guardian discussions work.',
        primaryHref: '/services/child-therapy',
        primaryLabel: 'Explore Child-Focused Support',
        secondaryHref: '/resources/helping-children-feel-understood-beyond-expectations',
        secondaryLabel: 'Read Parenting Reflection',
      };
    }
    if (goal === 'mentoring') {
      return {
        title: 'Accessible Mentoring',
        description:
          'Mentoring offers a reflective, non-clinical space focused on self-awareness, personal growth, and everyday clarity.',
        primaryHref: '/services/mentoring',
        primaryLabel: 'Explore Mentoring',
        secondaryHref: '/services',
        secondaryLabel: 'Compare All Services',
      };
    }
    if (goal === 'reading') {
      return {
        title: 'Mental Wellbeing Resource Centre',
        description:
          'Browse educational articles and printable reflection worksheets at your own pace before deciding whether to reach out.',
        primaryHref: '/resources',
        primaryLabel: 'Browse Resources',
        secondaryHref: '/resources/worksheets',
        secondaryLabel: 'View Printable Worksheets',
      };
    }
    return {
      title: '1:1 Individual Counselling',
      description:
        'A dedicated, trauma-informed space to talk through anxiety, overthinking, stress, self-esteem, relationships, or life transitions at your own pace.',
      primaryHref: '/services/individual-counselling',
      primaryLabel: 'Explore 1:1 Counselling',
      secondaryHref: '/contact',
      secondaryLabel: 'Ask a Question First',
    };
  };

  const showResult = recipient === 'child' || (recipient === 'self' && goal !== null);
  const rec = getRecommendation();

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Guided Support Finder' }]} />
          <span className="eyebrow">Website navigation guide</span>
          <h1>Let’s find the right place to start.</h1>
          <p>
            Answer one or two simple questions to find the most relevant pages on The Listening
            Room.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '820px' }}>
          <div className="card" style={{ gap: '28px' }}>
            <div>
              <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>
                1. Who are you exploring support information for?
              </h2>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn ${recipient === 'self' ? '' : 'light'}`}
                  onClick={() => setRecipient('self')}
                >
                  For myself (young adult / adult)
                </button>
                <button
                  type="button"
                  className={`btn ${recipient === 'child' ? '' : 'light'}`}
                  onClick={() => {
                    setRecipient('child');
                    setGoal(null);
                  }}
                >
                  For my child or adolescent
                </button>
              </div>
            </div>

            {recipient === 'self' && (
              <div>
                <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>
                  2. What would you like to explore first?
                </h2>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <button
                    type="button"
                    className={`btn ${goal === 'counselling' ? '' : 'light'}`}
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => setGoal('counselling')}
                  >
                    Understanding 1:1 counselling for emotional difficulties, anxiety, or stress
                  </button>
                  <button
                    type="button"
                    className={`btn ${goal === 'mentoring' ? '' : 'light'}`}
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => setGoal('mentoring')}
                  >
                    Exploring mentoring for personal growth and self-awareness
                  </button>
                  <button
                    type="button"
                    className={`btn ${goal === 'reading' ? '' : 'light'}`}
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => setGoal('reading')}
                  >
                    Reading educational articles and reflection worksheets before enquiring
                  </button>
                </div>
              </div>
            )}

            {showResult && (
              <div
                role="region"
                aria-label="Suggested starting page"
                style={{
                  background: 'var(--sage-soft)',
                  borderRadius: '20px',
                  padding: '26px',
                  border: '1px solid var(--sage)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Compass size={19} style={{ color: 'var(--green)' }} aria-hidden="true" />
                  <span className="eyebrow">Suggested Starting Point</span>
                </div>
                <h3 style={{ fontSize: '28px', margin: '0 0 10px' }}>{rec.title}</h3>
                <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>{rec.description}</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link className="btn" href={rec.primaryHref}>
                    {rec.primaryLabel} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link className="btn light" href={rec.secondaryHref}>
                    {rec.secondaryLabel}
                  </Link>
                  <button
                    type="button"
                    className="btn light sm"
                    onClick={() => {
                      setRecipient(null);
                      setGoal(null);
                    }}
                  >
                    <RotateCcw size={14} aria-hidden="true" /> Start Over
                  </button>
                </div>
              </div>
            )}

            <p
              style={{
                borderTop: '1px solid var(--line)',
                paddingTop: '16px',
                fontSize: '13px',
                color: 'var(--muted)',
                margin: 0,
              }}
            >
              <strong>Disclaimer:</strong> This guide is for navigating website information only. It
              does not diagnose a condition or recommend a treatment.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
