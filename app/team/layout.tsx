import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us — The Team Behind Phool Gobhi',
  description: 'Meet Rohitashwa Singh, the founder building Phool Gobhi in Gurugram to make everyday workouts, Indian meals, and habits easier to plan and track.',
  alternates: { canonical: '/team' },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
