import type { Metadata } from 'next';
import HomeExperience from '@/components/home/HomeExperience';

const title = 'General health and fitness · Phool Gobhi';
const description = 'Meet Gobhi and explore everyday habits, workout plans, fitness buddies and gym access.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/journeys/general' },
  openGraph: { title, description, url: '/journeys/general' },
};

export default function GeneralJourneyPage() {
  return (
    <HomeExperience
      androidUrl="/download/android"
      iosUrl={process.env.NEXT_PUBLIC_APP_STORE_URL || 'https://apps.apple.com/app/id6804278072'}
    />
  );
}
