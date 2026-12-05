import type { Metadata } from 'next';
import GymBrowseList from '@/components/gyms/GymBrowseList';

export const metadata: Metadata = {
  title: 'Metabolic Strength Access in Gurugram | Phool Gobhi',
  description: 'Explore participating Gurugram gyms with Metabolic Strength Access, the ₹2,000/month network membership for building a strength routine.',
  alternates: { canonical: '/gyms' },
};

export default function GymsPage() {
  return <GymBrowseList />;
}
