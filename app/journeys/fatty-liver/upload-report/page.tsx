import type { Metadata } from 'next';
import Link from 'next/link';
import UploadReportForm from '@/app/story/upload-report/UploadReportForm';
import { reportJourneys } from '@/lib/health-journeys/report-routes';

export const metadata: Metadata = { title: 'Upload your report | Phool Gobhi', robots: { index: false } };

export default function FattyLiverUploadPage() {
  const routes = reportJourneys['fatty-liver'];
  return (
    <section className="hj-shell hj-booking">
      <Link href={routes.back} className="hj-text-button">← Back to reports and testing</Link>
      <h1>Upload your report</h1>
      <p>Save a dated copy of your report in your private Health Vault.</p>
      <UploadReportForm journey="fatty-liver" />
      <p className="hj-story-form-link"><Link href={routes.plan} className="hj-text-button">Explore the plan without a report</Link></p>
    </section>
  );
}
