import type { Metadata } from 'next';
import '../journeys/journeys.css';

export const metadata: Metadata = {
  title: 'Type 2 Diabetes & Prediabetes | Phool Gobhi',
  description:
    'Start with your HbA1c report and choose a 30- or 90-day plan for meals and movement that fits your life with type 2 diabetes or prediabetes.',
  alternates: { canonical: '/story' },
  openGraph: {
    title: 'Type 2 Diabetes & Prediabetes | Phool Gobhi',
    description: 'Start with your HbA1c report, find a plan that fits your week and get help putting it into practice.',
    url: '/story',
    siteName: 'Phool Gobhi',
  },
};

export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
