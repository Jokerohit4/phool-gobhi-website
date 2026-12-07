import type { Metadata } from 'next';
import JourneyOpening from '@/components/story/JourneyOpening';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'Weight management';
const description = 'A free weight-management journey with a personalised self-guided plan, logging, rewards and support after missed days.';

export const metadata: Metadata = {
  title: `${title} | Phool Gobhi`,
  description,
  alternates: { canonical: '/journeys/weight' },
  ...shareMetadata(title, description, '/journeys/weight', {
    url: '/journeys/weight/opengraph-image',
    alt: 'Phool Gobhi weight management journey',
  }),
};

export default function WeightJourney() {
  return (
    <>
      <JourneyOpening journey="weight" />
      <HealthPlanWeek journey="weight" />
    </>
  );
}
