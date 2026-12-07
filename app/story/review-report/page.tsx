import type { Metadata } from 'next';
import Link from 'next/link';
import { reportJourneys, reportReviewPath } from '@/lib/health-journeys/report-routes';
import ReportReview from './ReportReview';

export const metadata: Metadata = { title: 'Review your report | Phool Gobhi', robots: { index: false } };

export default async function ReviewReportPage({ searchParams }: { searchParams: Promise<{ report?: string; journey?: string }> }) {
  const { report, journey: requestedJourney } = await searchParams;
  const journey = requestedJourney === 'fatty-liver' ? 'fatty-liver' : 'diabetes';
  const routes = reportJourneys[journey];
  const id = Number(report);
  const validReport = Number.isSafeInteger(id) && id > 0;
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
          <Link href={routes.plan} className="hj-button">Continue to the plan</Link>
          <Link href={routes.upload} className="hj-text-button">Upload a report</Link>
        </div>
      </section>
    </div>
  );
}
