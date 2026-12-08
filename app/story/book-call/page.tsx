import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_TELEPHONE, WHATSAPP_URL } from '@/lib/contact';
import TrackedLink from '@/components/TrackedLink';
import { diabetesPlans } from '@/lib/health-journeys/diabetes';
import CallRequestForm from './CallRequestForm';

export const metadata: Metadata = { title: 'Request a plan call | Phool Gobhi', robots: { index: false } };

const whatsappPlanUrl = `${WHATSAPP_URL}?text=${encodeURIComponent('Hi Phool Gobhi, I have a question about the plans.')}`;

export default async function BookCallPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  const selected = diabetesPlans.find(option => option.key === plan);
  return (
    <div className="health-journeys">
      <section className="hj-shell hj-booking">
        <Link href="/story#compare-plans" className="hj-text-button">← Back to plans</Link>
        <h1>Request a plan call</h1>
        <p>{selected ? `Ask about the ${selected.title}. We’ll email you to arrange a call, confirm what’s included in your city and explain how to start.` : 'Tell us your city and the best time to reach you. We’ll email you to arrange a call about the plan options available to you.'}</p>
        <CallRequestForm initialPlan={selected?.key} />
        <p className="hj-story-form-link">
          <TrackedLink cta="whatsapp_book_call" href={whatsappPlanUrl} className="hj-text-button">Prefer WhatsApp? Message us</TrackedLink>
          {' · '}
          <a href={`tel:${CONTACT_TELEPHONE}`} className="hj-text-button">Call Phool Gobhi now</a>
        </p>
      </section>
    </div>
  );
}
