import type { Metadata } from 'next';
import Image from 'next/image';
import JourneyHeader from './journeys/JourneyHeader';
import { shareMetadata } from '@/lib/share-metadata';
import { brandDescription, brandHeadline } from '@/lib/brand';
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
  { src: '/app-preview/water.webp', caption: 'Log small wins', alt: 'The app’s water screen with a daily progress indicator' },
];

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
                    <h1 id="welcome-title">{brandHeadline.first} <span>{brandHeadline.second}</span></h1>
                    <p className="hj-welcome-description">Log the thali you actually eat and a little strength in the app. Save your baseline and follow-up HbA1c with their dates. The comparison view is rolling out in newer app builds.</p>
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
          </div>
        </div>
      </section>
    </div>
  );
}
