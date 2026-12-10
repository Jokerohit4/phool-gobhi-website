'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { useSession } from '@/components/auth/SessionProvider';
import { reportFileLimit, reportFileTypes } from '@/lib/health-journeys/diabetes';
import { reportJourneys, reportReviewPath, type ReportJourney } from '@/lib/health-journeys/report-routes';

export default function UploadReportForm({ journey }: { journey: ReportJourney }) {
  const routes = reportJourneys[journey];
  const signIn = '/login?redirect=' + encodeURIComponent(routes.upload);
  const { user, loading } = useSession();
  const busy = useRef(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(false);
  const [result, setResult] = useState<{ id: number; status?: string } | null>(null);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const body = new FormData(event.currentTarget);
    const file = body.get('file');
    if (!(file instanceof File) || !file.size || !reportFileTypes.includes(file.type)) {
      setError('Choose a PDF, JPEG or PNG report.');
      return;
    }
    if (file.size > reportFileLimit) {
      setError('Choose a file up to 4 MB.');
      return;
    }
    busy.current = true;
    setUploading(true);
    setError('');
    try {
      const response = await fetch('/api/health/reports/upload', { method: 'POST', body });
      if (response.status === 401) {
        setExpired(true);
        return;
      }
      const data = await response.json().catch(() => null);
      if (!response.ok || !Number.isSafeInteger(data?.id)) {
        setError(data?.error || 'We couldn’t upload your report. Please try again.');
        return;
      }
      setResult(data);
    } catch {
      setError('We couldn’t connect. Check your connection and try again.');
    } finally {
      busy.current = false;
      setUploading(false);
    }
  }

  if (loading) return <p role="status">Loading your account…</p>;
  if (!user || expired) {
    return <div className="hj-booking-card">
      <p>{expired ? 'Your session expired. Sign in and choose your report again.' : 'Sign in to save your report to your own account.'}</p>
      <Link href={signIn} className="hj-button">Sign in to upload</Link>
    </div>;
  }

  return (
    <div className="hj-booking-card">
      <div role="status">
        {result && <>
          <h2>Report saved</h2>
          <p>{result.status === 'FAILED' ? 'We saved the file, but couldn’t read its values. You can still look at its status or continue to the plan.' : 'Review any extracted values against your original report before adding them to your health history.'}</p>
          <div className="hj-diabetes-actions">
            <Link href={reportReviewPath(result.id, journey)} className="hj-button">Review report</Link>
            <Link href={routes.plan} className="hj-text-button">Continue to the plan</Link>
          </div>
        </>}
      </div>
      {!result && (
        <form onSubmit={upload} aria-busy={uploading}>
          <fieldset disabled={uploading}>
            <legend className="sr-only">Lab report details</legend>
            <label>Report file <input name="file" type="file" accept={reportFileTypes.join(',')} aria-describedby="report-formats" required /></label>
            <p className="hj-phone-note" id="report-formats">PDF, JPEG or PNG, up to 4 MB.</p>
            <label>Date on the report <input name="reportDate" type="date" required /></label>
            <label className="hj-report-consent">
              <input name="readConsent" type="checkbox" value="yes" required />
              <span>This is my report. I agree to store it in Health Vault and let Google Cloud Document AI and, where enabled, the report-reading AI provider extract proposed values. <Link className="hj-text-button" href="/policies/privacy" target="_blank" rel="noopener noreferrer">Privacy policy</Link></span>
            </label>
            {error && <p role="alert" className="hj-booking-error">{error}</p>}
            <button className="hj-button" type="submit">{uploading ? 'Uploading and reading…' : 'Save to Health Vault'}</button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
