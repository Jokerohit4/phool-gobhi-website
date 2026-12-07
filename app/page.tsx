import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JourneyHeader from './journeys/JourneyHeader';
import HomeJourneyMotion from '@/components/home/HomeJourneyMotion';
import { buildMusclePath } from '@/lib/health-journeys/chapters';
import './journeys/journeys.css';

const title = 'Phool Gobhi · Choose your health journey';
const description = 'Meet Gobhi and choose where to start. Explore everyday health and fitness, type 2 diabetes and prediabetes, weight management, fatty liver support, or building muscle.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Phool Gobhi' },
};

const journeys = [
  {
    category: 'General health and fitness',
    title: 'I want better everyday habits',
    description: 'Find a workout, build a routine, or meet a fitness buddy.',
    href: '/journeys/general',
    image: '/gobhi/gobhi.png',
    theme: 'general',
  },
  {
    category: 'Type 2 diabetes and prediabetes',
    title: 'I need a blood sugar plan',
    description: 'Bring your HbA1c report and explore a plan for meals and movement.',
    href: '/story',
    image: '/story/beat-1.webp',
    theme: 'report',
  },
  {
    category: 'Weight management',
    title: 'I have a weight goal',
    description: 'Tell Gobhi where you’re starting and try a free weekly plan.',
    href: '/journeys/weight',
    image: '/journeys/ordinary-week.webp',
    theme: 'week',
  },
  {
    category: 'Fatty liver',
    title: 'I want help with fatty liver',
    description: 'Upload a report, request a test, or explore a personalised plan.',
    href: '/journeys/fatty-liver',
    image: '/journeys/fatty-liver-studio-mobile.webp',
    theme: 'liver',
  },
  {
    category: 'Build Muscle',
    title: 'I want to build muscle',
    description: 'Get a free home or gym plan and see how to progress your lifts.',
    href: buildMusclePath,
    image: '/journeys/build-muscle-card.webp',
    theme: 'muscle',
  },
] as const;

export default function Home() {
  return (
    <div className="health-journeys">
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
                <h1 id="welcome-title">Let’s find your <span>first step.</span></h1>
                <p className="hj-welcome-description">Want to move more, work toward a weight goal, or know what to do after a lab report? Tell me where you’re starting. I’ll show you what you can try this week.</p>
                <a className="hj-welcome-cta" href="#choose-your-journey">
                  Find my journey <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </section>
          <section className="hj-picker" aria-labelledby="choose-your-journey">
            <h2 id="choose-your-journey" tabIndex={-1}>What brings you here?</h2>
            <ul className="hj-card-grid">
              {journeys.map(({ category, title: label, description: summary, href, image, theme }) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className={`hj-card hj-card-${theme}`}>
                    <div className="hj-card-art" aria-hidden="true">
                      <Image src={image} alt="" fill sizes="(max-width: 690px) 21vw, (max-width: 1340px) 10vw, 134px" />
                    </div>
                    <div className="hj-card-copy">
                      <p className="hj-card-category">{category}{theme === 'muscle' && <> <span className="hj-card-free">Free</span></>}</p>
                      <h3>{label}</h3>
                      <p className="hj-card-summary">{summary}</p>
                    </div>
                    <span className="hj-card-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </HomeJourneyMotion>
      </div>
    </div>
  );
}
