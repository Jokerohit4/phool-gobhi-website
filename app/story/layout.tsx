import type { Metadata } from 'next';
import { shareMetadata } from '@/lib/share-metadata';
import '../journeys/journeys.css';

const title = 'Type 2 Diabetes & Prediabetes | Phool Gobhi';
const shareDescription = 'Start with your HbA1c report, find a plan that fits your week and get help putting it into practice.';

export const metadata: Metadata = {
  title,
  description:
    'Start with your HbA1c report and choose a 30- or 90-day plan for meals and movement that fits your life with type 2 diabetes or prediabetes.',
  alternates: { canonical: '/story' },
  ...shareMetadata(title, shareDescription, '/story', {
    url: '/story/opengraph-image',
    alt: 'Phool Gobhi’s type 2 diabetes and prediabetes journey',
  }),
};

export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
