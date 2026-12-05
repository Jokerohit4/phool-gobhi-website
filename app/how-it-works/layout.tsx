import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Phool Gobhi Works — Track Meals, Strength & HbA1c',
  description: 'Add your Day-0 HbA1c baseline, log Indian meals and strength workouts, then compare your Day-90 result. Built for people with prediabetes or diabetes.',
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
