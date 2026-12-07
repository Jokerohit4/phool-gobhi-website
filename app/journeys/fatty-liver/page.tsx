import type { Metadata } from 'next';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import JourneyOpening from '@/components/story/JourneyOpening';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'Living with fatty liver';
const description = 'Learn what fatty liver can mean, request a test booking, and explore a personalised plan with trainer and nutritionist support.';

export const metadata: Metadata = {
  title: `${title} | Phool Gobhi`,
  description,
  alternates: { canonical: '/journeys/fatty-liver' },
  ...shareMetadata(title, description, '/journeys/fatty-liver', {
    url: '/journeys/fatty-liver/opengraph-image',
    alt: 'Phool Gobhi fatty liver journey',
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
