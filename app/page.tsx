import type { Metadata } from 'next';
import Image from 'next/image';
import JourneyHeader from './journeys/JourneyHeader';
import { shareMetadata } from '@/lib/share-metadata';
import { brandDescription } from '@/lib/brand';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import AppStoreLinks from '@/components/AppStoreLinks';
import JsonLd from '@/components/JsonLd';
import TrackedLink from '@/components/TrackedLink';
import './journeys/journeys.css';

const title = 'Phool Gobhi | Healthier Habits for Prediabetes & Type 2 Diabetes';
const description = brandDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  ...shareMetadata(title, description, '/'),
};

const steps = [
  { day: 'Day 0', title: 'Save your report', body: 'Add your HbA1c result. It’s saved with its date, and you check every number before it counts.' },
  { day: 'Every day', title: 'Log real life', body: 'Snap the thali you actually ate and log a little strength. Missed a day? Do it today and carry on.' },
  { day: 'Follow-up', title: 'See what changed', body: 'When you have a follow-up, save the dated result and bring it to your doctor alongside your baseline and logs.' },
] as const;

const concerns = [
  {
    worry: 'I don’t understand my report.',
    answer: 'Upload it to Health Vault. If the reading succeeds, check each number and unit before adding it to your health history.',
  },
  {
    worry: 'Do I have to give up roti?',
    answer: 'You log the thali you actually eat: dal-chawal, roti-sabzi, all of it. Gobhi isn’t here to judge your plate. Check with your doctor before you change what you eat.',
  },
  {
    worry: 'I always fall off after a few days.',
    answer: 'Skipped Wednesday? Thursday doesn’t hold grudges. Do it today, or log just one meal, then carry on. A missed day isn’t a failed plan.',
  },
  {
    worry: 'Is this a doctor?',
    answer: 'No. Phool Gobhi is a companion for everyday choices. It helps you organise your information for a conversation with your doctor. It doesn’t diagnose, and it doesn’t change medication.',
  },
] as const;

const appPreviews = [
  { src: '/app-preview/weekly-plan.webp', caption: 'Plan the week', alt: 'The Phool Gobhi app showing a weekly workout and habit plan' },
  { src: '/app-preview/today.webp', caption: 'Know what to do today', alt: 'The Today screen showing scheduled workouts and habits' },
];

const plans = [
  {
    name: 'Free Everyday Tracking',
    price: '₹0',
    note: 'Always free',
    points: ['Indian meal logging', 'Strength consistency', 'Dated blood report history'],
  },
  {
    name: '30-Day Metabolic Guidance',
    price: '₹5,000',
    note: 'Launch price',
    points: [
      'Personalised Indian nutrition guidance',
      '4 trainer sessions during the 30-day term',
      'Unlimited visits at participating Gurugram gyms, or online training across India',
    ],
  },
  {
    name: '90-Day Metabolic Guidance',
    price: '₹13,000',
    note: 'Launch price',
    points: [
      'Day-0 to Day-90 HbA1c tracking',
      'Personalised Indian nutrition guidance',
      '12 trainer sessions during the 90-day term',
      'Unlimited visits at participating Gurugram gyms, or online training across India',
    ],
  },
  {
    name: 'Gurugram Metabolic Strength Pass',
    price: '₹2,000',
    note: '30 days',
    points: ['Unlimited QR check-in access across participating Gurugram partner gyms', '1 scan per gym per day'],
  },
] as const;

const APP_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Phool Gobhi',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Android, iOS',
  description: brandDescription,
  url: 'https://www.phoolgobhi.com',
  downloadUrl: APP_STORE_URL,
};

export default function Home() {
  return (
    <div className="health-journeys">
      <JsonLd data={APP_JSON_LD} />
      <JourneyHeader />
      <div className="hj-shell hj-hub">
        <div className="hj-home-flow">
          <div className="hj-home-stage">
            <div className="hj-home-rail">
              <section className="hj-welcome" aria-labelledby="welcome-title">
                <div className="hj-welcome-panel">
                  <div className="hj-welcome-copy">
                    <TrackedLink cta="home_other_goals" className="hj-other-chip" href="/journeys">Not diabetes? See other goals <span aria-hidden="true">→</span></TrackedLink>
                    <p className="hj-welcome-greeting">Hi, I’m Gobhi · for prediabetes and type 2 diabetes</p>
                    <h1 id="welcome-title">Borderline HbA1c? <span>Track real Indian meals and strength—see what changed in 90 days.</span></h1>
                    <p className="hj-welcome-description">Log the thali you actually eat and a little strength in the app. Save your baseline and follow-up HbA1c with their dates.</p>
                    <AppStoreLinks className="hj-store-links hj-welcome-stores" androidUrl="/download/android" iosUrl={APP_STORE_URL} />
                    <div className="hj-welcome-links">
                      <TrackedLink cta="home_walkthrough" className="hj-welcome-app" href="/story">See the walkthrough <span aria-hidden="true">→</span></TrackedLink>
                      <TrackedLink cta="home_start_report" className="hj-welcome-app" href="/story/upload-report">Have a report? Bring it <span aria-hidden="true">→</span></TrackedLink>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="hj-welcome-art" aria-hidden="true">
              <Image src="/journeys/gobhi-hero.webp" alt="" fill sizes="(max-width: 690px) 130px, (max-width: 1024px) 42vw, 520px" preload />
              <div className="hj-home-chips">
                <p className="hj-home-chip hj-home-chip-report"><b>HbA1c</b><span>Day 0 · your report</span></p>
                <p className="hj-home-chip hj-home-chip-thali"><b>Thali</b><span>What you actually ate</span></p>
                <p className="hj-home-chip hj-home-chip-compare"><b>Day 90</b><span>See what changed</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="hj-steps" aria-labelledby="steps-heading">
        <div className="hj-shell">
          <p className="hj-kicker">How it works</p>
          <h2 id="steps-heading">Three steps. Ninety days.</h2>
          <ol className="hj-step-list">
            {steps.map(({ day, title: stepTitle, body: stepBody }) => (
              <li key={day}>
                <p className="hj-step-day">{day}</p>
                <h3>{stepTitle}</h3>
                <p>{stepBody}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="hj-concerns" aria-labelledby="concerns-heading">
        <div className="hj-shell">
          <p className="hj-kicker">Go on, ask Gobhi</p>
          <h2 id="concerns-heading">The worries people start with.</h2>
          <ul className="hj-concern-grid">
            {concerns.map((item) => (
              <li key={item.worry}>
                <h3>“{item.worry}”</h3>
                <p>{item.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="hj-plans" aria-labelledby="plans-heading">
        <div className="hj-shell">
          <p className="hj-kicker">Plans and membership</p>
          <h2 id="plans-heading">Start free. Add guidance or a gym pass when you want it.</h2>
          <ul className="hj-plan-grid">
            {plans.map((plan) => (
              <li key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="hj-plan-price">{plan.price} <span>{plan.note}</span></p>
                <ul>
                  {plan.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <p className="hj-plan-fine">Phool Gobhi is a companion, not a doctor. It does not diagnose, treat or cure anything. <TrackedLink cta="home_plans_pricing" href="/pricing">See full plan details</TrackedLink></p>
        </div>
      </section>
      <section id="app-download" tabIndex={-1} className="hj-app-preview" aria-labelledby="app-preview-heading">
        <div className="hj-shell hj-app-preview-layout">
          <div className="hj-app-preview-copy">
            <h2 id="app-preview-heading">Keep your meals, workouts and reports together.</h2>
            <p>{brandDescription}</p>
            <AppStoreLinks className="hj-store-links" androidUrl="/download/android" iosUrl={APP_STORE_URL} />
            <div className="hj-app-preview-links">
              <TrackedLink cta="home_start_report_bottom" href="/story/upload-report">Bring your report</TrackedLink>
              <TrackedLink cta="home_pricing" href="/pricing">See plans and prices</TrackedLink>
            </div>
          </div>
          <div className="hj-app-preview-screens">
            {appPreviews.map(({ src, caption, alt }) => (
              <figure key={src}>
                <Image src={src} alt={alt} width={416} height={724} sizes="(max-width: 600px) 40vw, 180px" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
            <figure>
              <div className="hj-preview-baseline" role="img" aria-label="Illustration of a Day 0 HbA1c baseline card next to a logged Indian thali and a Day 90 follow-up">
                <p className="hj-preview-baseline-day">Day 0</p>
                <p className="hj-preview-baseline-title">HbA1c baseline</p>
                <p className="hj-preview-baseline-note">Your report, saved with its date</p>
                <p className="hj-preview-baseline-row"><b>Thali</b><span>What you actually ate</span></p>
                <p className="hj-preview-baseline-row"><b>Strength</b><span>Sessions you logged</span></p>
                <p className="hj-preview-baseline-row"><b>Day 90</b><span>Follow-up result</span></p>
              </div>
              <figcaption>Track real Indian meals &amp; HbA1c</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
