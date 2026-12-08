import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meet the Founder | Phool Gobhi',
  description: 'Meet Rohitashwa Singh, the founder building Phool Gobhi in Gurugram to help people managing prediabetes and type 2 diabetes plan meals and strength sessions and see what changed.',
  alternates: { canonical: '/team' },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
