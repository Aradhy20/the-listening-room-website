import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ResourceExplorer } from '@/components/ResourceExplorer';
import { BookingCTA } from '@/components/BookingCTA';

export const metadata: Metadata = {
  title: 'Resources & Mental Wellbeing Insights',
  description:
    'Educational reflections and mental wellbeing articles inspired by The Listening Room — covering anxiety, boundaries, self-compassion, childhood experiences, and personal growth.',
  alternates: { canonical: '/resources' },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ label: 'Resources' }]} />
          <span className="eyebrow">Insights &amp; reflections</span>
          <h1>Mental wellbeing resources.</h1>
          <p>
            Educational reflections inspired by topics shared on @the.listening.room__. These
            articles are for general learning and reflection and do not replace personalized
            psychological assessment or treatment.
          </p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <ResourceExplorer />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
