'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useSession } from '@/components/auth/SessionProvider';

export default function TestBookingForm() {
  const { user, loading } = useSession();
  const sending = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const pin = String(fields.get('pin') ?? '').trim();
    const preferredDate = String(fields.get('preferredDate') ?? '').trim();
    const preference = String(fields.get('preference') ?? '').trim();
    if (!name || !email || !/^[1-9][0-9]{5}$/.test(pin)) {
      setStatus('error');
      return;
    }

    sending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email,
          message: `Lab test appointment request\nPIN code: ${pin}\nPreferred date: ${preferredDate || 'Flexible'}\nLocation preference: ${preference || 'Flexible'}`,
        }),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  if (loading) return <p role="status">Loading booking details…</p>;

  return (
    <div className="hj-booking-card">
      <div role="status">
        {status === 'sent' && (
          <>
            <h2>Test request received</h2>
            <p>Our team will review your request and contact you by email about the test and available appointments.</p>
          </>
        )}
      </div>
      {status !== 'sent' && (
        <form onSubmit={submit} aria-busy={status === 'sending'}>
          <fieldset disabled={status === 'sending'}>
            <legend className="sr-only">Booking details</legend>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" defaultValue={user?.name ?? ''} maxLength={200} required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" defaultValue={user?.email ?? ''} maxLength={254} required />
            </label>
            <label>
              PIN code for testing
              <input name="pin" type="text" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" title="Enter a six-digit Indian PIN code" maxLength={6} required />
            </label>
            <label>Preferred test date (optional) <input name="preferredDate" type="date" /></label>
            <label>Location preference (optional)
              <select name="preference">
                <option value="">Either option</option>
                <option value="Visit a lab">Visit a lab</option>
                <option value="Home collection if available">Home collection if available</option>
              </select>
            </label>
            <p className="hj-phone-note">If you’re unsure which test to book, ask your doctor.</p>
            {status === 'error' && <p className="hj-booking-error" role="alert">We couldn’t send your request. Check your details and try again.</p>}
            <button className="hj-button" type="submit">{status === 'sending' ? 'Sending…' : 'Send test request'}</button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
