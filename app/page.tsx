import type { Metadata } from 'next';
import Image from 'next/image';
import JourneyHeader from './journeys/JourneyHeader';
import HomeJourneyMotion from '@/components/home/HomeJourneyMotion';
import { buildMusclePath } from '@/lib/health-journeys/chapters';
import { shareMetadata } from '@/lib/share-metadata';
import { brandDescription, brandHeadline } from '@/lib/brand';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import AppStoreLinks from '@/components/AppStoreLinks';
import JsonLd from '@/components/JsonLd';
import TrackedLink from '@/components/TrackedLink';
import './journeys/journeys.css';

const title = 'Phool Gobhi | Workout Plans, Indian Meals & Daily Habits';
const description = brandDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  ...shareMetadata(title, description, '/'),
};

const journeys = [
  {
    category: 'General health and fitness',
    title: 'I want better everyday habits',
    description: 'Find a workout, build a routine, or meet a fitness buddy.',
    href: '/journeys/general',
    image: '/gobhi/gobhi.png',
    theme: 'general',
    free: true,
  },
  {
    category: 'Type 2 diabetes and prediabetes',
    title: 'I need a blood sugar plan',
    description: 'Bring your HbA1c report and explore a plan for meals and movement.',
    href: '/story',
    image: '/story/beat-1.webp',
    theme: 'report',
    free: false,
  },
  {
    category: 'Weight management',
    title: 'I have a weight goal',
    description: 'Set a goal, get a weekly plan, and track your progress.',
    href: '/journeys/weight',
    image: '/journeys/ordinary-week.webp',
    theme: 'week',
    free: true,
  },
  {
    category: 'Fatty liver',
    title: 'I want help with fatty liver',
    description: 'Upload a report, request a test, or explore a personalised plan.',
    href: '/journeys/fatty-liver',
    image: '/journeys/fatty-liver-studio-mobile.webp',
    theme: 'liver',
    free: false,
  },
  {
    category: 'Build Muscle',
    title: 'I want to build muscle',
    description: 'Get a home or gym plan and see how to progress your lifts.',
    href: buildMusclePath,
    image: '/journeys/build-muscle-card.webp',
    theme: 'muscle',
    free: true,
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
        <HomeJourneyMotion artwork={
          <div className="hj-welcome-art" aria-hidden="true">
            <div className="hj-home-props">
              <span className="hj-home-prop hj-home-prop-clipboard" />
              <span className="hj-home-prop hj-home-prop-target" />
              <span className="hj-home-prop hj-home-prop-dumbbell" />
            </div>
            <Image src="/journeys/gobhi-hero.webp" alt="" fill sizes="(max-width: 690px) 130px, (max-width: 1024px) 42vw, 520px" preload />
          </div>
        }>
          <section className="hj-welcome" aria-labelledby="welcome-title">
            <div className="hj-welcome-panel">
              <div className="hj-welcome-copy">
                <p className="hj-welcome-greeting">Hi, I’m Gobhi.</p>
                <h1 id="welcome-title">{brandHeadline.first} <span>{brandHeadline.second}</span></h1>
                <p className="hj-welcome-description">Make a plan for your workouts, log Indian meals and habits, and see how they add up. Tell me where you’re starting and I’ll show you a first step.</p>
                <TrackedLink cta="home_find_journey" className="hj-welcome-cta" href="#choose-your-journey">
                  Find my journey <span aria-hidden="true">↓</span>
                </TrackedLink>
                <TrackedLink cta="home_see_app" className="hj-welcome-app" href="#app-download">See the app <span aria-hidden="true">↓</span></TrackedLink>
              </div>
            </div>
          </section>
          <section className="hj-picker" aria-labelledby="choose-your-journey">
            <h2 id="choose-your-journey" tabIndex={-1}>What brings you here?</h2>
            <ul className="hj-card-grid">
              {journeys.map(({ category, title: label, description: summary, href, image, theme, free }) => (
                <li key={href}>
                  <TrackedLink cta={`journey_card_${theme}`} href={href} prefetch={false} className={`hj-card hj-card-${theme}`}>
                    <div className="hj-card-art" aria-hidden="true">
                      <Image src={image} alt="" fill sizes="(max-width: 690px) 21vw, (max-width: 1340px) 10vw, 134px" />
                    </div>
                    <div className="hj-card-copy">
                      <p className="hj-card-category">{free && <span className="hj-card-free">Free</span>} {category}</p>
                      <h3>{label}</h3>
                      <p className="hj-card-summary">{summary}</p>
                    </div>
                    <span className="hj-card-arrow" aria-hidden="true">→</span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </section>
        </HomeJourneyMotion>
      </div>
      <section id="app-download" tabIndex={-1} className="hj-app-preview" aria-labelledby="app-preview-heading">
        <div className="hj-shell hj-app-preview-layout">
          <div className="hj-app-preview-copy">
            <h2 id="app-preview-heading">Your week, all in one app.</h2>
            <p>{brandDescription}</p>
            <AppStoreLinks className="hj-store-links" androidUrl="/download/android" iosUrl={APP_STORE_URL} />
            <div className="hj-app-preview-links">
              <TrackedLink cta="home_interactive_tour" href="/journeys/general">Try the interactive tour</TrackedLink>
              <TrackedLink cta="home_reviews" href="/testimonials">Read or share a review</TrackedLink>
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
