'use client';

import { useState } from 'react';
import { Printer, FileText } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';

interface Worksheet {
  id: string;
  title: string;
  subtitle: string;
  instructions: string;
  prompts: string[];
}

const WORKSHEETS: Worksheet[] = [
  {
    id: 'daily-emotional-reflection',
    title: 'Daily Emotional Reflection',
    subtitle: 'A gentle check-in to notice what you are carrying today.',
    instructions: 'Take 5 quiet minutes without judging what comes up.',
    prompts: [
      'What emotion felt most noticeable today?',
      'Where did I notice that feeling in my body or energy?',
      'What felt supportive or calming today, even in a small way?',
      'What is one gentle thing I need right now?',
    ],
  },
  {
    id: 'understanding-my-boundaries',
    title: 'Understanding My Boundaries',
    subtitle: 'Clarifying limits while staying connected and compassionate.',
    instructions: 'Reflect on a recent moment where you felt stretched or depleted.',
    prompts: [
      'Where did I say "yes" when I wanted to pause or say "no"?',
      'What boundary would help me protect my energy without shutting people out?',
      'How could I express that boundary kindly and clearly?',
    ],
  },
  {
    id: 'positive-self-talk-journal',
    title: 'Positive Self-Talk Journal',
    subtitle: 'Shifting from harsh inner criticism to steady, fair language.',
    instructions: 'Write down a self-critical thought, then respond as you would to a close friend.',
    prompts: [
      'What harsh or self-critical thought showed up recently?',
      'If a friend shared this same struggle with me, what would I say to them?',
      'What is a fairer, gentler way to phrase this for myself?',
    ],
  },
  {
    id: 'identifying-personal-strengths',
    title: 'Identifying Personal Strengths',
    subtitle: 'Noticing resilience and qualities you may overlook.',
    instructions: 'Think about a challenge you navigated in the past year.',
    prompts: [
      'What helped me get through a difficult week recently?',
      'What quality in myself am I proud of, even if it feels quiet?',
      'Who or what reminds me of my strengths?',
    ],
  },
  {
    id: 'self-awareness-reflection',
    title: 'Self-Awareness Reflection',
    subtitle: 'Exploring patterns, triggers, and emotional needs.',
    instructions: 'Use curiosity rather than criticism as you answer.',
    prompts: [
      'What situations tend to trigger overthinking for me?',
      'When I feel overwhelmed, do I usually withdraw, overwork, or seek reassurance?',
      'What helps me feel grounded when my mind speeds up?',
    ],
  },
  {
    id: 'parent-child-conversation-prompts',
    title: 'Parent–Child Conversation Prompts',
    subtitle: 'Low-pressure prompts to help children feel heard.',
    instructions: 'Share during a calm moment (e.g., drawing, walking, or bedtime) without rushing to fix.',
    prompts: [
      'What was one moment today that felt easy, and one moment that felt tricky?',
      'If your feelings today were weather, what kind of weather would they be?',
      'Is there anything you wish grown-ups understood better about your day?',
    ],
  },
];

export default function WorksheetsPage() {
  const [activeId, setActiveId] = useState<string>(WORKSHEETS[0].id);
  const active = WORKSHEETS.find((w) => w.id === activeId) ?? WORKSHEETS[0];

  return (
    <>
      <section className="page-hero no-print">
        <div className="wrap">
          <Breadcrumbs
            items={[{ label: 'Resources', href: '/resources' }, { label: 'Worksheets' }]}
          />
          <span className="badge pending" style={{ marginBottom: '10px' }}>
            Educational Reflection Tools · Pending Therapist Final Review
          </span>
          <h1>Printable Reflection Worksheets</h1>
          <p>
            Select any worksheet below to preview and print or save as a PDF. These exercises are
            for personal reflection and are not therapy or clinical treatment.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="cards-2 no-print" style={{ marginBottom: '28px', gap: '12px' }}>
            {WORKSHEETS.map((ws) => {
              const selected = ws.id === active.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => setActiveId(ws.id)}
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: '18px',
                    border: selected ? '2px solid var(--green)' : '1px solid var(--line)',
                    background: selected ? 'var(--sage-soft)' : 'var(--paper)',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={16} style={{ color: 'var(--green)' }} aria-hidden="true" />
                    <strong style={{ fontSize: '16px', color: 'var(--ink)' }}>{ws.title}</strong>
                  </div>
                  <span style={{ fontSize: '13.5px', color: 'var(--muted)' }}>{ws.subtitle}</span>
                </button>
              );
            })}
          </div>

          <article
            className="card"
            style={{
              maxWidth: '820px',
              marginInline: 'auto',
              padding: '40px',
              background: '#ffffff',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '16px',
                flexWrap: 'wrap',
                borderBottom: '1px solid var(--line)',
                paddingBottom: '20px',
                marginBottom: '24px',
              }}
            >
              <div>
                <span className="eyebrow">The Listening Room · Reflection Sheet</span>
                <h2 style={{ fontSize: '32px', margin: '8px 0 6px' }}>{active.title}</h2>
                <p style={{ color: 'var(--muted)', margin: 0 }}>{active.subtitle}</p>
              </div>
              <button
                type="button"
                className="btn sm no-print"
                onClick={() => window.print()}
              >
                <Printer size={15} aria-hidden="true" /> Print / Save as PDF
              </button>
            </div>

            <p style={{ fontSize: '14.5px', color: 'var(--ink)', marginBottom: '24px' }}>
              <strong>How to use:</strong> {active.instructions}
            </p>

            <div style={{ display: 'grid', gap: '24px' }}>
              {active.prompts.map((prompt, index) => (
                <div key={prompt}>
                  <p style={{ fontWeight: 600, margin: '0 0 10px' }}>
                    {index + 1}. {prompt}
                  </p>
                  <div
                    style={{
                      height: '76px',
                      border: '1px dashed var(--line)',
                      borderRadius: '12px',
                      background: 'var(--paper)',
                    }}
                  />
                </div>
              ))}
            </div>

            <p
              style={{
                borderTop: '1px solid var(--line)',
                paddingTop: '16px',
                marginTop: '28px',
                fontSize: '12px',
                color: 'var(--muted)',
              }}
            >
              Educational Disclaimer: This worksheet is for general self-reflection and educational
              awareness only. It does not constitute counselling, psychotherapy, diagnosis, or
              medical treatment.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
