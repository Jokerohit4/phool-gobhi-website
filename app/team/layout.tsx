import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us — The Team Behind Phool Gobhi',
  description: 'Meet the team building Phool Gobhi to connect Indian meals, strength workouts, and dated blood reports.',
  alternates: { canonical: '/team' },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}