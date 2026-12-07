'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';

type Reading = { id: number; metric: string; rawValue: string; normalizedValue: string | number | null; unit: string | null };
type Review = { status: string; reportDate?: string; results: Reading[] };

export default function ReportReview({ id, signIn }: { id: number; signIn: string }) {
  const [review, setReview] = useState<Review | null>();
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/health/reports/review?report=' + id, { signal: controller.signal, cache: 'no-store' }).then(async response => {
      if (response.status === 401) {
        setExpired(true);
        return;
      }
      const data = await response.json();
      if (response.ok) setReview(data);
      else {
        setError(data.error ?? 'We couldn’t open your report.');
        setReview(null);
      }
    }).catch(() => {
      if (!controller.signal.aborted) {
        setError('We couldn’t open your report. Refresh the page to try again.');
        setReview(null);
      }
    });
    return () => controller.abort();
  }, [id]);

  async function confirm(event: FormEvent<HTMLFormElement>, extractionId: number) {
    event.preventDefault();
    if (saving) return;
    const value = new FormData(event.currentTarget).get('value');
    if (typeof value !== 'string' || !value.trim() || !Number.isFinite(Number(value))) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/health/reports/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ extractionId, confirmedValue: Number(value) }),
      });
      if (response.status === 401) setExpired(true);
      else if (response.ok) {
        setReview(previous => previous ? { ...previous, results: previous.results.filter(result => result.id !== extractionId) } : previous);
        setFeedback('Confirmed and saved to your health history.');
      } else setError('We couldn’t confirm this value. Please try again.');
    } catch {
      setError('We couldn’t connect. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (expired) return <Link href={signIn} className="hj-button">Sign in to review</Link>;
  if (review === undefined) return <p role="status">Opening your Health Vault…</p>;
  return (
    <div className="hj-booking-card hj-report-review">
      {review?.reportDate && <p>Report date {review.reportDate}</p>}
      {review?.status === 'FAILED' && <p>The file is saved, but the values couldn’t be extracted. You can try uploading a clearer copy.</p>}
      {(review?.status === 'PENDING' || review?.status === 'PROCESSING') && <p>The report is still being read. Refresh this page to check for results.</p>}
      {review?.status === 'COMPLETED' && review.results.length === 0 && <p>There are no values waiting for confirmation.</p>}
      {review?.results.map(reading => (
        <form key={reading.id} onSubmit={event => confirm(event, reading.id)}>
          <fieldset disabled={saving}>
            <legend>{reading.metric.replaceAll('_', ' ')}</legend>
            <p className="hj-phone-note">Text read from the report: {reading.rawValue}</p>
            {reading.unit && reading.normalizedValue !== null
              ? <>
                  <label>Confirm value ({reading.unit})
                    <input name="value" type="number" min="0" max="999999.99" step="0.01" defaultValue={reading.normalizedValue} required />
                  </label>
                  <button type="submit" className="hj-button">Confirm this value</button>
                </>
              : <p className="hj-phone-note">This value needs a number and unit before it can be confirmed here.</p>}
          </fieldset>
        </form>
      ))}
      {error && <p role="alert" className="hj-booking-error">{error}</p>}
      <p role="status">{feedback}</p>
    </div>
  );
}
