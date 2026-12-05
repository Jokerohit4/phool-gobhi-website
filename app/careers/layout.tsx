import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers at Phool Gobhi',
  description: 'Join Phool Gobhi and help people in India understand their metabolic health through daily habits and dated blood reports.',
  alternates: { canonical: '/careers' },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
