import type { Metadata } from 'next';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import JourneyOpening from '@/components/story/JourneyOpening';
import { buildMusclePath } from '@/lib/health-journeys/chapters';

const title = 'Build Muscle';
const description = 'Build muscle with a free home or gym training plan. Learn how to progress your lifts, support training with food and recovery, and track sets, reps and load.';

export const metadata: Metadata = {
  title: `${title} · Phool Gobhi`,
  description,
  alternates: { canonical: buildMusclePath },
  openGraph: { title, description, url: buildMusclePath },
};

export default function BuildMuscleJourney() {
  return (
    <>
      <JourneyOpening journey="build-muscle" />
      <HealthPlanWeek journey="build-muscle" />
    </>
  );
}
