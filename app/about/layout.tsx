import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Phool Gobhi | A Companion for Prediabetes & Diabetes',
  description: 'Phool Gobhi helps people managing prediabetes or type 2 diabetes log Indian meals and strength sessions, track dated results, and find a clearer next step to discuss with their doctor.',
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
