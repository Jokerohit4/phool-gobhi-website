import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JourneyHeader from './JourneyHeader';
import TrackedLink from '@/components/TrackedLink';
import { buildMusclePath } from '@/lib/health-journeys/chapters';
import { shareMetadata } from '@/lib/share-metadata';

const title = 'Choose your goal | Phool Gobhi';
const description = 'Weight, fatty liver, getting stronger or just moving more: pick where you are starting and Gobhi builds the week around it.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/journeys' },
  ...shareMetadata(title, description, '/journeys'),
};

const goals = [
  {
    category: 'Weight',
    title: 'I have a weight goal and a busy week',
    description: 'Set a goal, get a weekly plan, and get back on track when life gets in the way.',
    href: '/journeys/weight',
    image: '/journeys/weight-studio.webp',
    theme: 'week',
    fit: 'cover',
  },
  {
    category: 'Fatty liver',
    title: 'Fatty liver showed up on my report',
    description: 'Upload a report, request a test, or explore a personalised plan.',
    href: '/journeys/fatty-liver',
    image: '/journeys/fatty-liver-studio.webp',
    theme: 'liver',
    fit: 'cover',
  },
  {
    category: 'Strength',
    title: 'I want to get stronger',
    description: 'Get a home or gym plan and see how to progress your lifts.',
    href: buildMusclePath,
    image: '/journeys/build-muscle-studio.webp',
    theme: 'muscle',
    fit: 'cover',
  },
  {
    category: 'Everyday habits',
    title: 'I just want to move more',
    description: 'Find a workout, build a routine, or meet a fitness buddy.',
    href: '/journeys/general',
    image: '/journeys/gobhi-welcome.webp',
    theme: 'general',
    fit: 'contain',
  },
] as const;

export default function JourneysIndex() {
  return (
    <>
      <JourneyHeader />
      <main className="hj-shell hj-goals">
        <Link href="/" className="hj-text-button">← Back</Link>
        <p className="hj-kicker">Not here for diabetes?</p>
        <h1>What brings you here?</h1>
        <p className="hj-goals-intro">Pick the one that sounds most like you. You can change it later in the app.</p>
        <ul className="hj-goal-grid">
          {goals.map(({ category, title: label, description: summary, href, image, theme, fit }) => (
            <li key={href}>
              <TrackedLink cta={`journey_card_${theme}`} href={href} className={`hj-goal hj-goal-${theme}`}>
                <div className={`hj-goal-art hj-goal-art-${fit}`} aria-hidden="true">
                  <Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, 580px" />
                </div>
                <div className="hj-goal-copy">
                  <p className="hj-goal-category">{category}</p>
                  <h2>{label}</h2>
                  <p>{summary}</p>
                  <span className="hj-goal-go">Start <span aria-hidden="true">→</span></span>
                </div>
              </TrackedLink>
            </li>
          ))}
        </ul>
        <p className="hj-goals-back">Managing prediabetes or type 2 diabetes? <Link href="/">Start here instead</Link></p>
      </main>
    </>
  );
}
