import type { Metadata } from 'next';
import { brandDescription } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'How Phool Gobhi Works | Workout Plans, Meals & Habits',
  description: brandDescription,
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
