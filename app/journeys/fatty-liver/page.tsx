import type { Metadata } from 'next';
import HealthPlanWeek from '@/components/story/HealthPlanWeek';
import JourneyOpening from '@/components/story/JourneyOpening';

const title = 'Living with fatty liver';
const description = 'Learn what fatty liver can mean, request a test booking, and explore a personalised plan with trainer and nutritionist support.';

export const metadata: Metadata = {
  title: `${title} · Phool Gobhi`,
  description,
  alternates: { canonical: '/journeys/fatty-liver' },
  openGraph: { title, description, url: '/journeys/fatty-liver' },
};

export default function FattyLiverJourney() {
  return (
    <>
      <JourneyOpening journey="fatty-liver" />
      <HealthPlanWeek journey="fatty-liver" />
    </>
  );
}
