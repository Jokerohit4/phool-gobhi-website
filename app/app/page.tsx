import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AppLanding from '@/components/AppLanding';

const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL ?? '';

export const metadata: Metadata = {
  title: 'Get the Phool Gobhi App',
  description:
    'Track Indian meals and strength workouts and compare dated HbA1c results over 90 days with the Phool Gobhi app.',
  alternates: { canonical: '/app' },
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return <AppLanding />;
}
