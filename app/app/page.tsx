import type { Metadata } from 'next';
import AppLanding from '@/components/AppLanding';
import { brandDescription } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Get the Phool Gobhi App',
  description: brandDescription,
  alternates: { canonical: '/app' },
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return <AppLanding />;
}
