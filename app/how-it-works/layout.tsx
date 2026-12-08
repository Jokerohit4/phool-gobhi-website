import type { Metadata } from 'next';
import { brandDescription } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'How Phool Gobhi Works | Indian Meals, Strength & HbA1c',
  description: brandDescription,
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
