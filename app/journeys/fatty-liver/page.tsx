import type { Metadata } from 'next';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import JourneyOpening from '@/components/story/JourneyOpening';
import { journeyChapters } from '@/lib/health-journeys/chapters';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'Living with fatty liver';
const description = 'Learn what fatty liver can mean, request a test booking, and explore a personalised plan with trainer and nutritionist support.';

export const metadata: Metadata = {
  title: `${title} · Phool Gobhi`,
  description,
  alternates: { canonical: '/journeys/fatty-liver' },
  ...shareMetadata(title, description, '/journeys/fatty-liver', {
    url: journeyChapters['fatty-liver'].poster,
    alt: journeyChapters['fatty-liver'].alt,
  }),
};

export default function FattyLiverJourney() {
  return (
    <>
      <JourneyOpening journey="fatty-liver" />
      <HealthPlanWeek journey="fatty-liver" />
    </>
  );
}
