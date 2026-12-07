import type { Metadata } from 'next';
import Link from 'next/link';
import UploadReportForm from './UploadReportForm';

export const metadata: Metadata = { title: 'Upload your report · Phool Gobhi', robots: { index: false } };

export default function UploadReportPage() {
  return (
    <div className="health-journeys">
      <section className="hj-shell hj-booking">
        <Link href="/story#diabetes-plans" className="hj-text-button">← Back to the journey</Link>
        <h1>Upload your report</h1>
        <p>Save a dated copy of your lab report in your private Health Vault.</p>
        <UploadReportForm journey="diabetes" />
        <p className="hj-story-form-link"><Link href="/story#compare-plans" className="hj-text-button">Explore plans without a report</Link></p>
      </section>
    </div>
  );
}
