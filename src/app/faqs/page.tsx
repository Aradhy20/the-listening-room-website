import type { Metadata } from 'next';
import { FAQS } from '@/data/faqs';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { BookingCTA } from '@/components/BookingCTA';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about booking a session, what happens in your first conversation, online availability, child-focused support, and privacy at The Listening Room.',
  alternates: { canonical: '/faqs' },
};

export default function FaqsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.filter((f) => !f.needsConfirmation).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'FAQs' }]} />
          <span className="eyebrow">Before you reach out</span>
          <h1>Frequently asked questions.</h1>
          <p>
            You are always welcome to ask questions before booking. Here are answers to the most
            common questions about getting started with The Listening Room.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ maxWidth: '860px' }}>
          <FAQAccordion items={FAQS} />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
