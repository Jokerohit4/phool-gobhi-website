import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Partner Your Gym With Phool Gobhi',
  description: 'Join Metabolic Strength Access, the Phool Gobhi network that connects Gurugram gyms with members building a strength routine.',
  alternates: { canonical: '/partnerships' },
};

export default function PartnershipsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
