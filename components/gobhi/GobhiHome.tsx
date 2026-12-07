'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import LoadingWithMascot from '@/components/LoadingWithMascot';
import ThemeSwitch from '@/components/ThemeSwitch';
import AppStoreLinks from '@/components/AppStoreLinks';
import { useSession } from '@/components/auth/SessionProvider';
import { journeyChapters } from '@/lib/gobhi-story/journey';
import './gobhi-home.css';

function SiteLinks() {
  return <nav className="story-site-links" aria-label="More from Phool Gobhi">
    <Link href="/about">About us</Link><Link href="/partnerships">For gyms</Link><Link href="/contact">Contact</Link><Link href="/policies/privacy">Privacy</Link><Link href="/policies/terms">Terms</Link>
  </nav>;
}

export default function GobhiHome({ androidUrl, iosUrl, embedded = false }: { androidUrl: string; iosUrl: string; embedded?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { user, loading } = useSession();
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let cancelled = false, dispose: (() => void) | undefined, watcher: IntersectionObserver | undefined;
    const start = () => {
      import('@/lib/gobhi-story/controller').then(({ mountGobhiStory }) => {
        if (!cancelled) dispose = mountGobhiStory(element);
      }).catch((error) => {
        console.error('[gobhi] story failed to mount', error);
        if (!cancelled) { element.classList.add('no-webgl'); element.querySelector('.loading')?.classList.add('done'); }
      });
    };
    const host = embedded ? element.closest<HTMLElement>('#app-preview') : null;
    if (host && 'IntersectionObserver' in window) {
      // Embedded below the story: wait until the visitor is a few screens away before creating a second
      // WebGL context and fetching the large Gobhi model, so the story scene gets the whole device first.
      watcher = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        watcher?.disconnect();
        start();
      }, { rootMargin: '300% 0px' });
      watcher.observe(host);
    } else start();
    return () => { cancelled = true; watcher?.disconnect(); dispose?.(); };
  }, [embedded]);

  return <div ref={root} className="gobhi-home" data-phase="hello" data-scene="hello" data-embedded={embedded || undefined} data-tour-active={embedded ? "false" : undefined}>
    <div className="story-content" inert>
    <a className="skip" href="#report">Skip to the app tour</a>
    <div className="story-progress" aria-hidden="true"><i/></div>
    <header className="masthead">
      <a className="brand" href="#hello" aria-label="Phool Gobhi home"><Image src="/gobhi/gobhi.png" width={42} height={42} alt="" priority/><span>phool<br/>gobhi</span></a>
      <span className="edition" aria-hidden="true">90 DAYS. NO SUGAR-COATING.</span>
      <div className="masthead-actions">
        <details className="story-menu"><summary aria-label="Explore Phool Gobhi"><span aria-hidden="true">☰</span><span className="menu-label">Explore</span></summary><nav aria-label="Website">
          <p className="menu-heading">Take the tour</p>
          <button id="explore-eat">Meals <span aria-hidden="true">↓</span></button><button id="explore-move">Workouts and gyms <span aria-hidden="true">↓</span></button><button id="explore-habit">Habits <span aria-hidden="true">↓</span></button><button id="explore-consult">Talk to a person <span aria-hidden="true">↓</span></button><button id="explore-compare">Tests: Day 0 to Day 90 <span aria-hidden="true">↓</span></button>
          <p className="menu-heading">Around the site</p>
          <Link href="/gyms">Find a gym <span aria-hidden="true">→</span></Link><Link href="/coach">Your coach <span aria-hidden="true">→</span></Link>
          {!loading && (user
            ? <Link href="/account/profile">Your account <span aria-hidden="true">→</span></Link>
            : <Link href="/login">Log in <span aria-hidden="true">→</span></Link>)}
          <Link href="/partnerships">For gyms &amp; partners <span aria-hidden="true">→</span></Link><Link href="/about">Our story <span aria-hidden="true">→</span></Link><Link href="/contact">Say hello <span aria-hidden="true">→</span></Link>
          <ThemeSwitch/>
        </nav></details>
        <button className="header-cta" id="get-app">{embedded ? 'Find your plan' : 'Get the app'} <span aria-hidden="true">↓</span></button>
      </div>
    </header>
    {embedded
      ? <h2 id="story-heading" className="sr-only" tabIndex={-1}>A practical plan after your HbA1c report</h2>
      : <h1 id="story-heading" className="sr-only" tabIndex={-1}>A practical plan after your HbA1c report</h1>}
    <p className="sr-only">For people with type 2 diabetes or prediabetes. Plan meals and movement that fit your day, find a way back after a busy week and prepare for your follow-up.</p>
    <div className="world"><canvas id="story-canvas" role="img" aria-label="Follow Gobhi into a sample week. Use the phone controls to pick a meal, choose a routine and try a reset."/></div>
    <section className="scene-copy" id="scene-copy" aria-live="polite" hidden><p className="eyebrow" id="scene-kicker"/><h2 id="scene-heading" tabIndex={-1}/><p id="scene-description"/></section>
    <div className="intro-caption" id="intro-caption"><span>Try a sample plan</span><button className="text-button" id="start-story">See how it works <span>↓</span></button></div>
    <div className="story-controls">
    <nav className="phone-nav-targets" aria-label="App preview navigation">{['Day 0','Eat','Move','Habits','Talk','Day 90'].map(tab=><button key={tab} data-phone-tab={tab} aria-label={`App preview: ${tab}`} hidden>{tab}</button>)}</nav>
    <button id="demo-action" className="demo-action phone-hotspot" aria-label="Try the app preview" hidden/>
    <aside className="app-interaction" id="app-interaction" aria-label="Try the plan with Gobhi" hidden>
      <p id="phone-screen-summary" className="sr-only"/>
      <p className="interaction-caption">TRY YOUR NEXT STEP.</p>
      <div id="meal-choices" className="interaction-choices" role="group" aria-label="Choose a sample meal" hidden><button data-meal="dal" aria-pressed="true">Dal &amp; rice</button><button data-meal="paneer" aria-pressed="false">Paneer bowl</button></div>
      <div id="workout-choices" className="interaction-choices" role="group" aria-label="Choose where to train" hidden><button data-workout="home" aria-pressed="true">At home</button><button data-workout="gym" aria-pressed="false">At the gym</button></div>
      <div className="interaction-main"><div><strong id="interaction-stat"/><p id="interaction-detail"/></div><button id="interaction-action" className="interaction-action">Start from this report</button></div>
      <div className="interaction-footer"><span id="interaction-feedback" role="status" aria-live="polite">Try a step in the sample plan</span><Link id="plan-call-link" href="/story/book-call" hidden>Request a plan call ↗</Link><button id="journey-follow" hidden>Then, meals <span aria-hidden="true">→</span></button></div>
    </aside>
    </div>
    <div className="utilities"><button id="motion" aria-pressed="false">◌ <span>Motion on</span></button><button id="about" aria-label="About the product preview">i</button></div>
    <div className="scroll-hint" id="scroll-hint"><i/><span>SCROLL TO FOLLOW GOBHI</span></div>
    <div className="scroll-story" id="story-track">{journeyChapters.slice(0, -1).map(id => <div key={id} id={id}/>)}
      <div id="join">
    <div className="join-panel" id="join-panel" hidden={!embedded}><h2 id="join-heading" tabIndex={-1}>You’ve seen the week.<br/><span>Now make it yours.</span></h2><p>Pick a plan for meals and movement that fits your life. Get help choosing a starting point and making changes when your week gets busy.</p>
      <AppStoreLinks androidUrl={androidUrl} iosUrl={iosUrl} primary />
      {embedded && <div className="hj-tour-next">
        <Link href="/story/upload-report" className="text-button">Upload report</Link>
        <a href="#compare-plans" className="text-button">Compare plans <span aria-hidden="true">↓</span></a>
      </div>}
      <button className="replay text-button" id="replay">Say hi again <span>↺</span></button><SiteLinks/>
    </div>
      </div>
    </div>
    <dialog id="about-dialog"><button className="dialog-close" aria-label="Close dialog">×</button><p className="eyebrow">A LITTLE LOOK INSIDE PHOOL GOBHI</p><h2>Try a week<br/>with Gobhi.</h2><p>Start with a sample report, pick a meal, choose where to train and find one step to take after a busy day.</p><p className="fine-print">App screens use sample data. These demonstrations stay on this page and don’t change your account.</p><button className="dialog-button">Back to Gobhi →</button></dialog>
    <div className="toast" role="status" aria-live="polite"/>
    </div>
    <div className="loading" role="status">
      <LoadingWithMascot
        audience="customer"
        minVisibleMs={0}
        mascotSize={88}
        message="Gobhi’s prepping your first 90 days. No sugar-coating."
        className="gobhi-loading-content"
      />
    </div>
    <div className="no-webgl-message">
      <Image src="/gobhi/gobhi.png" width={100} height={100} alt="Gobhi, your metabolic health companion"/>
      <h2 tabIndex={-1}>Find a routine<br/>you can follow.</h2><p>Start with your report and choose a plan for meals and movement that fits your week.</p>
      <AppStoreLinks androidUrl={androidUrl} iosUrl={iosUrl}/>
      {embedded && <Link className="text-button" href="/story#compare-plans">Explore the plans ↓</Link>}
      <button className="text-button" onClick={() => location.reload()}>Meet Gobhi in 3D <span>↻</span></button>
      <SiteLinks/>
      <ThemeSwitch/>
    </div>
    <noscript><style>{'.gobhi-home .loading,.gobhi-home .story-content,.gobhi-home .no-webgl-message button{display:none!important}.gobhi-home .no-webgl-message{display:flex!important}'}</style></noscript>
  </div>;
}
