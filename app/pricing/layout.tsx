import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — Pay Per Session, No Membership | Phool Gobhi',
  description: 'See how Gurugram gym session prices, optional per-gym plans, wallet top-ups and cancellations work.',
  alternates: { canonical: '/pricing' },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}