'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import GobhiHome from '@/components/gobhi/GobhiHome';
import ThemeSwitch from '@/components/ThemeSwitch';
import { BEATS, REPORT_MARKERS } from '@/lib/report-story/beats';
import './report-story.css';

const openingLabel = "Sample lab report, HbA1c 6.1%. " +
  REPORT_MARKERS.map(({ label, value, unit, flag }) => label + ' ' + value + ' ' + unit + ', ' + flag + '.').join(' ');

function StaticOpeningReport() {
  return (
    <section className="rs-opening" aria-labelledby="rs-lab-title">
      <div className="rs-lab-sheet">
        <div className="rs-lab-heading">
          <h1 id="rs-lab-title">Lab report</h1>
          <p>Sample results</p>
        </div>
        <div className="rs-lab-a1c">
          <div><h2>HbA1c</h2><p>3-month average</p></div>
          <strong>6.1<span>%</span></strong>
        </div>
        <table className="rs-lab-results">
          <thead><tr><th scope="col">Test</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {REPORT_MARKERS.map(({ label, value, unit, flag }) => (
              <tr key={label}>
                <th scope="row">{label}<span className="rs-lab-flag">{flag}</span></th>
                <td><strong>{value}</strong> <span>{unit}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <a className="rs-lab-continue" href="#report-beat-1">Continue <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

export default function ReportStory({ androidUrl, iosUrl }: { androidUrl: string; iosUrl: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let cancelled = false;
    let dispose: (() => void) | null = null;
    import('@/lib/report-story/controller')
      .then(({ mountReportStory }) => {
        if (!cancelled) dispose = mountReportStory(element);
      })
      .catch((error) => {
        if (!cancelled) element.classList.add('no-webgl');
        console.error('[report-story] Unable to start the story scene', error);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div ref={root} className="report-story" data-beat="0" data-report-focus="true">
      <header className="rs-masthead">
        <Link className="rs-brand" href="/" aria-label="Phool Gobhi home">
          <Image src="/gobhi/gobhi.png" width={39} height={39} alt="" priority />
          <span>phool<br />gobhi</span>
        </Link>
        <nav className="rs-actions" aria-label="Site">
          <a className="rs-nav-tour" href="#app-preview">App tour</a>
          <details className="rs-menu">
            <summary>Explore</summary>
            <div className="rs-menu-panel" onClick={event => {
              if (event.target instanceof Element && event.target.closest('a')) {
                event.currentTarget.closest('details')?.removeAttribute('open');
              }
            }}>
              <a href="#app-preview">App tour</a>
              <a href="#diabetes-plans">Explore the plans</a>
              <a className="rs-demo-link" href="#report">Day 0 report</a>
              <a className="rs-demo-link" href="#compare">Day 90 comparison</a>
              <hr />
              <Link href="/">All journeys</Link>
              <Link href="/gyms">Find a gym</Link>
              <Link href="/coach">Your coach</Link>
              <Link href="/account/profile">Your account</Link>
              <Link href="/partnerships">For gyms &amp; partners</Link>
              <Link href="/about">Our story</Link>
              <Link href="/contact">Contact</Link>
              <ThemeSwitch />
            </div>
          </details>
          <Link className="rs-button rs-primary" href="/story/upload-report">Upload report <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="rs-progress" aria-hidden="true"><i /></div>
      </header>

      <div id="report-track" className="rs-track">
        <div className="rs-stage">
          <div className="rs-showcase">
            <div className="rs-art">
              <Image className="rs-poster" src={BEATS[0].image} alt="" fill priority sizes="100vw" />
              <canvas id="report-canvas" role="img" aria-label={openingLabel} />
            </div>
            <a className="rs-opening-next" href="#report-beat-1" data-report-next={0}>Continue the story <span aria-hidden="true">↓</span></a>
            <div className="rs-copy">
              {BEATS.map((beat, index) => (
                <article key={beat.label} data-beat-index={index} inert={index !== 0}>
                  <p className="rs-kicker">{index === 0 ? 'A plan after your HbA1c report' : beat.label}</p>
                  <h2 tabIndex={-1}>{beat.title}</h2>
                  <p className="rs-body">{beat.body}</p>
                  <div className="rs-story-links">
                    {index < BEATS.length - 1
                      ? <a className="rs-button rs-primary" href={`#report-beat-${index + 2}`} data-report-next={index + 1}>
                          {index === 0 ? 'Start the story' : 'Next scene'} <span aria-hidden="true">↓</span>
                        </a>
                      : <a className="rs-button rs-primary" href="#app-preview">See how the plan works <span aria-hidden="true">↓</span></a>}
                    {(index === 0 || index === BEATS.length - 1) && <a className="rs-text-link" href="#diabetes-plans">Compare plans</a>}
                    {index === BEATS.length - 1 && <a className="rs-text-link" href="#download-app">Download the app ↓</a>}
                  </div>
                </article>
              ))}
            </div>
            <nav className="rs-chapters" aria-label="Report story scenes">
              {BEATS.map((beat, index) => (
                <a key={beat.label} href={`#report-beat-${index + 1}`} data-report-next={index} aria-label={beat.label} aria-current={index === 0 ? 'step' : undefined}>
                  <span />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="rs-static">
        <StaticOpeningReport />
        {BEATS.map((beat, index) => (
          <section key={beat.label} className={index === 0 ? 'rs-static-beat rs-static-narration' : 'rs-static-beat'} id={`report-beat-${index + 1}`}>
            {index > 0 && <Image src={beat.image} alt={beat.alt} width={746} height={668} sizes="(max-width: 767px) 90vw, 48vw" />}
            <div>
              <p className="rs-kicker">{index === 0 ? 'A plan after your HbA1c report' : beat.label}</p>
              <h2>{beat.title}</h2>
              <p className="rs-body">{beat.body}</p>
              {index === 0 && <a className="rs-text-link" href="#diabetes-plans">Compare plans</a>}
            </div>
          </section>
        ))}
      </div>

      <section id="app-preview" className="rs-tour" tabIndex={-1} aria-label="Phool Gobhi app tour">
        <GobhiHome embedded androidUrl={androidUrl} iosUrl={iosUrl} />
      </section>
      <noscript><style>{'.report-story .rs-track,.report-story .gobhi-home,.report-story .rs-demo-link{display:none!important}.report-story .rs-static,.report-story .rs-no-script{display:block!important}.report-story .rs-tour{margin-top:0!important}'}</style></noscript>
      <section className="rs-no-script">
        <h2>Make a plan for the weeks between tests.</h2>
        <p>Start with your report, then choose meals and movement that fit your week.</p>
        <div className="rs-story-links">
          <a className="rs-button rs-primary" href="#compare-plans">Compare the plans</a>
          <Link className="rs-text-link" href="/story/book-call">Request a plan call</Link>
        </div>
      </section>
    </div>
  );
}
