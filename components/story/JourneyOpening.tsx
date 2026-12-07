'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { JourneyDownloadButtons } from './JourneyDownloads';
import { journeyChapters, liverReportUploadPath, liverTestBookingPath, type JourneyName } from '@/lib/health-journeys/chapters';
import '@/components/story/report-story.css';

export default function JourneyOpening({ journey }: { journey: JourneyName }) {
  const root = useRef<HTMLDivElement>(null);
  const chapter = journeyChapters[journey];

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let cancelled = false;
    let dispose: (() => void) | null = null;
    Promise.all([
      import('@/lib/report-story/controller'),
      import('@/lib/health-journeys/scene'),
    ]).then(([controller, scene]) => {
      if (!cancelled) {
        dispose = controller.mountScrollStory(element, scene.createHealthJourneyScene(journey), chapter.stops, false, false);
        if (!dispose) element.classList.add('no-webgl');
      }
    }).catch(() => {
      if (!cancelled) element.classList.add('no-webgl');
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [journey, chapter.stops]);

  return (
    <div ref={root} className={`report-story hj-cinematic hj-cinematic-${journey}`} data-beat="0" data-report-focus="false">
      <h1 className="sr-only">{chapter.title}</h1>
      <header className="rs-masthead">
        <Link className="rs-brand" href="/" aria-label="Phool Gobhi home">
          <Image src="/gobhi/gobhi.png" width={39} height={39} alt="" />
          <span>phool<br />gobhi</span>
        </Link>
        <nav className="rs-actions" aria-label="Site">
          <Link href="/">All journeys</Link>
          <Link className="rs-button rs-primary" href="/app">Get the app <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="rs-progress" aria-hidden="true"><i /></div>
      </header>

      <div id="report-track" className="rs-track">
        <div className="rs-stage">
          <div className="rs-showcase">
            <div className="rs-art">
              <picture className="hj-studio-poster">
                <source media="(max-width: 767px)" srcSet={chapter.mobilePoster} />
                <Image src={chapter.poster} alt="" width={1440} height={960} unoptimized preload />
              </picture>
              <canvas id="report-canvas" role="img" aria-label={chapter.alt} />
            </div>
            <div className="rs-copy">
              {chapter.scenes.map(({ label, title, body, visual }, index) => (
                <article key={label} data-beat-index={index} inert={index !== 0}>
                  <p className="rs-kicker">{index === 0 ? chapter.label : label}</p>
                  <h2 tabIndex={-1}>{title}</h2>
                  <p className="rs-body">{body}</p>
                  <div className="rs-story-links">
                    {visual === 'report' && <>
                      <Link className="rs-button rs-primary" href={liverReportUploadPath}>Upload my report</Link>
                      <Link className="rs-text-link" href={liverTestBookingPath}>Request a test</Link>
                    </>}
                    {index === chapter.scenes.length - 1
                      ? <>
                          <JourneyDownloadButtons buttonClass="rs-button rs-primary" />
                          <a className="rs-text-link" href={chapter.next}>{chapter.nextLabel} <span aria-hidden="true">↓</span></a>
                        </>
                      : <a className={visual === 'report' ? 'rs-text-link' : 'rs-button rs-primary'} href={`#report-beat-${index + 2}`} data-report-next={index + 1}>{index === 0 ? 'Follow the journey' : 'Next scene'} <span aria-hidden="true">↓</span></a>}
                    {index === 0 && <a className="rs-text-link" href={chapter.next}>{journey === 'build-muscle' ? chapter.nextLabel : 'Try the plan'}</a>}
                  </div>
                </article>
              ))}
            </div>
            <nav className="rs-chapters" aria-label="Story scenes">
              {chapter.scenes.map(({ label }, index) => (
                <a key={label} href={`#report-beat-${index + 1}`} data-report-next={index} aria-label={label} title={label} aria-current={index === 0 ? 'step' : undefined}>
                  <span />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="rs-static">
        <div className="hj-static-opening">
          <picture className="hj-studio-poster">
            <source media="(max-width: 767px)" srcSet={chapter.mobilePoster} />
            <Image src={chapter.poster} alt={chapter.alt} width={1440} height={960} unoptimized />
          </picture>
        </div>
        {chapter.scenes.map(({ label, title, body, visual }, index) => (
          <section key={label} id={`report-beat-${index + 1}`} className="rs-static-beat rs-static-narration">
            <p className="rs-kicker">{label}</p>
            <h2>{title}</h2>
            <p className="rs-body">{body}</p>
            {visual === 'report' && <div className="rs-story-links">
              <Link className="rs-button rs-primary" href={liverReportUploadPath}>Upload my report</Link>
              <Link className="rs-text-link" href={liverTestBookingPath}>Request a test</Link>
            </div>}
          </section>
        ))}
        <div className="rs-story-links hj-static-next">
          <JourneyDownloadButtons buttonClass="rs-button rs-primary" />
          <a href={chapter.next} className="rs-text-link">{chapter.nextLabel} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <noscript><style>{'.hj-cinematic .rs-track{display:none}.hj-cinematic .rs-static{display:block}.hj-cinematic .rs-masthead{opacity:1;visibility:visible!important}'}</style></noscript>
    </div>
  );
}
