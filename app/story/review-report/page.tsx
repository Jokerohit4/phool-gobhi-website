import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { appSchemeForHost } from '@/lib/appDeepLink';
import { reportJourneys, reportReviewPath } from '@/lib/health-journeys/report-routes';
import ReportReview from './ReportReview';

export const metadata: Metadata = { title: 'Review your report | Phool Gobhi', robots: { index: false } };

export default async function ReviewReportPage({ searchParams }: { searchParams: Promise<{ report?: string; journey?: string }> }) {
  const { report, journey: requestedJourney } = await searchParams;
  const journey = requestedJourney === 'fatty-liver' ? 'fatty-liver' : 'diabetes';
  const routes = reportJourneys[journey];
  const id = Number(report);
  const validReport = Number.isSafeInteger(id) && id > 0;
  const scheme = appSchemeForHost((await headers()).get('host') ?? '');
  const guidanceLink = `${scheme}://guidance${validReport ? `?report=${id}` : ''}`;
  return (
    <div className="health-journeys">
      <section className="hj-shell hj-booking">
        <Link href={routes.back} className="hj-text-button">← Back to the journey</Link>
        <h1>Review your report</h1>
        <p>Compare the extracted values with your original report. Confirm a value only after checking the number and unit.</p>
        {validReport
          ? <ReportReview id={id} signIn={'/login?redirect=' + encodeURIComponent(reportReviewPath(id, journey))} />
          : <p>Open a report after uploading it to Health Vault.</p>}
        <div className="hj-diabetes-actions hj-story-form-link">
          <a href={guidanceLink} className="hj-button">Open in app Guidance</a>
          <Link href="/story/book-call" className="hj-text-button">Ask about a plan</Link>
          <Link href={routes.upload} className="hj-text-button">Upload a report</Link>
        </div>
        <p className="hj-phone-note">Confirming a reading saves it to Health Vault. For guided or clinical review, complete the report review in app Guidance or ask the team how to start. If the link does not open, <Link href="/app">get the app</Link> and find your report in Guidance. Sign in to the app with the same phone number you used here, or the report will not appear.</p>
        {journey === 'diabetes' && <p className="hj-phone-note"><a href={`${scheme}://hba1c-comparison`} className="hj-text-button">Open HbA1c comparison</a> when available in your app build.</p>}
      </section>
    </div>
  );
}
