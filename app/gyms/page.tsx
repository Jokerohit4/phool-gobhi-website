import type { Metadata } from 'next';
import GymBrowseList from '@/components/gyms/GymBrowseList';

export const metadata: Metadata = {
  title: 'Find a Gym for Your Strength Routine in Gurugram | Phool Gobhi',
  description: 'Explore participating gyms in Gurugram and find facilities that fit your strength-training routine.',
  alternates: { canonical: '/gyms' },
};

export default function GymsPage() {
  return <GymBrowseList />;
}
