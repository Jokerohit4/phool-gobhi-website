import { WHATSAPP_URL, WHATSAPP_DISPLAY } from '@/lib/contact';
import type { Metadata } from 'next';
import { PosterFill, PosterOutline, StickerBadge } from '@/components/Poster';

export const metadata: Metadata = {
  title: 'Delete Your Account | Phool Gobhi',
  description: 'How to request deletion of your Phool Gobhi account and personal data, from inside the app or without it.',
  alternates: { canonical: '/policies/delete-account' },
};

export default function DeleteAccountPage() {
  return (
    <section className="relative min-h-screen section-padding dot-grid bg-cream-50 dark:bg-gray-950 overflow-hidden">
      <StickerBadge color="terracotta" size={46} rotate={-8} delay={0.3} motion="pulse" className="absolute top-24 left-[6%] hidden lg:flex">🗑️</StickerBadge>

      <div className="container-custom max-w-3xl relative z-10">
        <div className="text-center mb-10">
          <h1 className="font-display text-5xl md:text-6xl mb-4">
            <PosterOutline>Delete Your</PosterOutline> <PosterFill color="emerald">Account</PosterFill>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            You can request deletion of your Phool Gobhi account and personal data at any time, whether or not
            you have the app installed.
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          <div className="card-premium p-6 space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Close your account in the app</h2>
            <p>
              In the app, go to <strong>Profile &rarr; Delete Account</strong>. This closes your account, signs you out,
              and removes your public profile from view. Account closure archives your records, including health
              records. To request erasure of personal data, contact us using the instructions below.
            </p>
          </div>

          <div className="card-premium p-6 space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Request erasure or get help closing your account
            </h2>
            <p>
              Email{' '}
              <a href="mailto:hello@phoolgobhi.com" className="text-emerald-600 dark:text-emerald-400 underline">
                hello@phoolgobhi.com
              </a>{' '}
              or WhatsApp{' '}
              <a href={WHATSAPP_URL} className="text-emerald-600 dark:text-emerald-400 underline">
                {WHATSAPP_DISPLAY}
              </a>{' '}
              with the subject or message &quot;Delete my account&quot;. If you use WhatsApp, write from the number
              registered to your account. Tell us whether you want to close the account, request erasure, or both.
              We verify account ownership before acting and will explain what can be erased, what must be retained, and
              the next steps.
            </p>
          </div>

          <div className="card-premium p-6 space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">What an erasure request can cover</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Your profile — name, phone number, email, gender, date of birth, fitness goals, profile photo</li>
              <li>Your Buddy profile, bio, photos, matches, and chat messages</li>
              <li>Your referral data and connections</li>
              <li>
                Your health data: values read from Health Connect or Apple Health, workouts, recorded run routes, food
                logs and photos, cycle data, medical documents and lab reports (including the stored files), AI coach
                conversations, and your consent records
              </li>
            </ul>
            <p>
              Contact support about any remaining wallet balance before closing your account.
            </p>
          </div>

          <div className="card-premium p-6 space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">What we retain, and why</h2>
            <p>
              Booking, payment, wallet and payout records are kept after deletion where required for accounting, tax,
              or dispute-resolution obligations. We may keep a record of the request and how it was handled. See our{' '}
              <a href="/policies/privacy" className="text-emerald-600 dark:text-emerald-400 underline">
                Privacy Policy
              </a>{' '}
              for details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
