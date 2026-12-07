import type { Metadata } from 'next';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import JourneyOpening from '@/components/story/JourneyOpening';
import { buildMusclePath, journeyChapters } from '@/lib/health-journeys/chapters';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'Build Muscle';
const description = 'Build muscle with a free home or gym training plan. Learn how to progress your lifts, support training with food and recovery, and track sets, reps and load.';

export const metadata: Metadata = {
  title: `${title} · Phool Gobhi`,
  description,
  alternates: { canonical: buildMusclePath },
  ...shareMetadata(title, description, buildMusclePath, {
    url: journeyChapters['build-muscle'].poster,
    alt: journeyChapters['build-muscle'].alt,
  }),
};

export default function BuildMuscleJourney() {
  return (
    <>
      <JourneyOpening journey="build-muscle" />
      <HealthPlanWeek journey="build-muscle" />
    </>
  );
}
