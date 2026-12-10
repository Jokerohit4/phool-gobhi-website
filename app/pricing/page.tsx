import type { Metadata } from 'next';
import Link from 'next/link';
import TrackedLink from '@/components/TrackedLink';
import { WHATSAPP_URL } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Plans and Prices | Phool Gobhi',
  description:
    'Free self-guided journeys, 30- and 90-day guidance plans for prediabetes and type 2 diabetes, and a Gurugram gym membership. See what each plan includes and costs.',
  alternates: { canonical: '/pricing' },
};

const guidance = [
  {
    key: '30',
    name: '30-day plan',
    price: '₹5,000',
    note: 'Launch price',
    summary: 'A month to build a routine you can repeat.',
    includes: [
      'Nutrition support',
      '4 trainer sessions during the 30-day term',
      'Unlimited gym visits at participating Gurugram gyms, or online home training elsewhere',
      'A plan for a follow-up HbA1c around Day 90',
    ],
    fine: 'A repeat HbA1c test is an optional ₹1,000 add-on for active Metabolic Guidance members in Gurugram, subject to availability.',
  },
  {
    key: '90',
    name: '90-day plan',
    price: '₹13,000',
    note: 'Launch price',
    summary: 'Long enough to see what changed.',
    includes: [
      'Nutrition support and 12 trainer sessions during the 90-day term',
      'Unlimited gym visits at participating Gurugram gyms, or online home training elsewhere',
      'One follow-up HbA1c test around Day 90, where the service is available',
      'A baseline from the report you upload, and a follow-up to compare it with',
    ],
    fine: 'Before payment, confirm test availability in your city. After the refund window, request the test from your active membership in the app so the team can arrange it around Day 90.',
  },
];

const wellness = [
  { name: 'Gym only', detail: 'Unlimited sessions at participating Gurugram gyms', price: '₹2,000' },
  { name: 'Weekly online training', detail: '4 online trainer sessions', price: '₹3,000' },
  { name: 'Twice-weekly online training', detail: '8 online trainer sessions', price: '₹5,000' },
  { name: 'Online training', detail: '16 online trainer sessions', price: '₹8,000' },
  { name: 'Trainer and gym', detail: '16 trainer sessions and unlimited gym', price: '₹10,000' },
  { name: 'Trainer, gym and nutritionist', detail: '16 in-person trainer sessions, unlimited gym and 2 nutritionist sessions', price: '₹12,000' },
];

const addOns = [
  { name: 'Gym session', price: '₹99' },
  { name: 'Trainer session', price: '₹500' },
  { name: 'Nutritionist session', price: '₹1,000' },
];

export default function PricingPage() {
  return (
    <div className="bg-cream-50 dark:bg-gray-950">
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Plans and prices
          </p>
          <h1 className="mb-5 text-4xl font-semibold leading-tight text-gray-900 dark:text-white sm:text-5xl">
            Start free. Get guided when you want to.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Prices are in rupees and are launch prices. Plans are opening in stages, so we confirm what is available in
            your city on a short call before you pay. The final amount is always shown before checkout.
          </p>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-2 text-3xl font-semibold text-gray-900 dark:text-white">Free to start</h2>
          <p className="mb-6 max-w-3xl leading-relaxed text-gray-700 dark:text-gray-300">
            Log meals, workouts and everyday habits for free in the app. Try the sample journeys to explore ways to
            plan a week around your goals.
          </p>
          <TrackedLink cta="pricing_free_journeys" href="/journeys" className="btn-secondary inline-block">
            Pick a free journey
          </TrackedLink>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Prediabetes and type 2 diabetes
          </p>
          <h2 className="mb-3 text-3xl font-semibold text-gray-900 dark:text-white">Metabolic Guidance</h2>
          <p className="mb-8 max-w-3xl leading-relaxed text-gray-700 dark:text-gray-300">
            For people who already know their numbers. Start with your HbA1c report, build a plan for meals and
            movement around your week, and compare your results at the end.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {guidance.map((plan) => (
              <article key={plan.key} className="card-premium flex flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
                <p className="mt-2 text-4xl font-semibold text-emerald-800 dark:text-emerald-300">{plan.price}</p>
                <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">{plan.note}</p>
                <p className="mb-4 font-medium text-gray-800 dark:text-gray-200">{plan.summary}</p>
                <ul className="mb-4 list-disc space-y-1.5 pl-5 text-gray-700 dark:text-gray-300">
                  {plan.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">{plan.fine}</p>
                <TrackedLink
                  cta={`pricing_guidance_${plan.key}_call`}
                  href={`/story/book-call?plan=${plan.key}`}
                  className="btn-primary mt-auto inline-block text-center"
                >
                  Ask about the {plan.name}
                </TrackedLink>
              </article>
            ))}
          </div>
          <ul className="mt-6 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            <li>Request a full refund to your original payment method within 72 hours of payment, even if you have used sessions. This window also starts at payment for a scheduled renewal.</li>
            <li>Gym and in-person trainers are in Gurugram only. Everywhere else, support is online at the same price.</li>
            <li>If your confirmed report requires clinical clearance, wait for the review outcome before starting covered gym or trainer sessions.</li>
            <li>
              Phool Gobhi is a companion, not a doctor. It does not diagnose, treat or cure anything, and it does not
              replace your doctor&apos;s advice.
            </li>
          </ul>
          <p className="mt-5 text-gray-700 dark:text-gray-300">
            Fatty-liver guidance is priced individually based on the support available in your city.{' '}
            <TrackedLink cta="pricing_request_fatty_liver_call" href="/story/book-call?plan=fatty-liver" className="font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300">
              Ask about fatty-liver guidance
            </TrackedLink>
            {'. For other goals, '}
            <TrackedLink cta="pricing_request_call" href="/story/book-call" className="font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300">
              Request a plan call
            </TrackedLink>
            .
          </p>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Gurugram
          </p>
          <h2 className="mb-3 text-3xl font-semibold text-gray-900 dark:text-white">Gym network membership</h2>
          <p className="mb-2 text-4xl font-semibold text-emerald-800 dark:text-emerald-300">₹2,000</p>
          <p className="mb-5 text-sm text-gray-600 dark:text-gray-400">For a 30-day term</p>
          <ul className="mb-6 list-disc space-y-1.5 pl-5 text-gray-700 dark:text-gray-300">
            <li>Unlimited sessions across participating Gurugram gyms.</li>
            <li>One covered regular gym visit per gym per day, subject to available slots. Class bookings have their own terms.</li>
            <li>You renew yourself. There is no auto-debit, pause or transfer.</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href="/app" className="btn-primary inline-block">Find the membership in the app</Link>
            <Link href="/gyms" className="btn-secondary inline-block">Browse gym listings</Link>
          </div>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">In the app, look for Metabolic Strength Access. Check that your gym and time are covered in the app before booking. The web directory also lists separately priced sessions.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-3 text-3xl font-semibold text-gray-900 dark:text-white">Wellness plans</h2>
          <p className="mb-6 max-w-3xl leading-relaxed text-gray-700 dark:text-gray-300">
            For fitness goals such as weight loss, stamina or guided workouts. Each plan runs for 30 days.
          </p>
          <div className="card-premium overflow-hidden">
            <table className="w-full text-left">
              <caption className="sr-only">Wellness plans and prices</caption>
              <thead>
                <tr className="border-b border-cream-200 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
                  <th scope="col" className="px-4 py-3 font-semibold">Plan</th>
                  <th scope="col" className="px-4 py-3 font-semibold">What it includes</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {wellness.map((row) => (
                  <tr key={row.name} className="border-b border-cream-200 last:border-0 dark:border-gray-800">
                    <th scope="row" className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{row.name}</th>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.detail}</td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-800 dark:text-emerald-300">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mb-3 mt-8 text-xl font-semibold text-gray-900 dark:text-white">Add-ons</h3>
          <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">Add-ons require an eligible active plan. Eligible Metabolic Guidance plans may get a discount on four or more trainer sessions. Check the quote before paying.</p>
          <ul className="flex flex-wrap gap-3">
            {addOns.map((item) => (
              <li key={item.name} className="rounded-full border border-cream-200 bg-cream-100 px-4 py-2 text-sm font-medium text-gray-800 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200">
                {item.name} · {item.price}
              </li>
            ))}
          </ul>
          <ul className="mt-6 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            <li>Gym and in-person trainers are in Gurugram only. Elsewhere, trainers and nutrition support are online.</li>
            <li>Missed sessions are not reimbursed. For a refund, contact support.</li>
          </ul>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="mb-3 text-3xl font-semibold text-gray-900 dark:text-white">Not sure which one fits?</h2>
          <p className="mx-auto mb-7 max-w-xl leading-relaxed text-gray-700 dark:text-gray-300">
            Tell us your city and we can discuss the support available there. You can save and check your own report
            in Health Vault and start logging for free.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedLink cta="pricing_upload_report" href="/story/upload-report" className="btn-primary inline-block">
              Upload your report
            </TrackedLink>
            <TrackedLink cta="pricing_whatsapp" href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi Phool Gobhi, I have a question about the plans.')}`} className="btn-secondary inline-block">
              Ask on WhatsApp
            </TrackedLink>
          </div>
          <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            Prices can change for future purchases. What you buy keeps the terms it was bought on.
          </p>
        </div>
      </section>
    </div>
  );
}
