import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Phool Gobhi Works — Pay-Per-Session Gym Booking',
  description: 'Browse Gurugram gyms, choose a session, check your price and cancellation options, and check in at the gym.',
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
