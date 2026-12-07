import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'General health and fitness | Phool Gobhi';
const description = 'Build a free workout routine with Gobhi, track everyday habits and find fitness buddies.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/journeys/general' },
  ...shareMetadata(title, description, '/journeys/general', {
    url: '/journeys/general/opengraph-image',
    alt: 'Phool Gobhi general health and fitness journey',
  }),
};

export default function GeneralJourneyPage() {
  return (
    <HomeExperience
      androidUrl="/download/android"
      iosUrl={APP_STORE_URL}
    />
  );
}
