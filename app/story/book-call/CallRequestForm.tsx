'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useSession } from '@/components/auth/SessionProvider';
import { planCallOptions } from '@/lib/health-journeys/diabetes';

export default function CallRequestForm({ initialPlan }: { initialPlan?: string }) {
  const { user, loading } = useSession();
  const busy = useRef(false);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'error'>('ready');

  async function requestCall(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const city = String(fields.get('city') ?? '').trim();
    const availability = String(fields.get('availability') ?? '').trim();
    if (!name || !email || !city) {
      setStatus('error');
      return;
    }
    const plan = planCallOptions.find(option => option.key === fields.get('plan'));
    busy.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email,
          message: `Plan introduction call request\nPlan: ${plan?.title ?? 'Help me choose'}\nCity: ${city}\nPreferred time (IST): ${availability || 'Any time'}`,
        }),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    } finally {
      busy.current = false;
    }
  }

  if (loading) return <p role="status">Loading booking details…</p>;
  return (
    <div className="hj-booking-card">
      <div role="status">
        {status === 'sent' && <>
          <h2>Call request received</h2>
          <p>Our team will review your request and use the email you provided to discuss availability and arrange a time.</p>
        </>}
      </div>
      {status !== 'sent' && (
        <form onSubmit={requestCall} aria-busy={status === 'sending'}>
          <fieldset disabled={status === 'sending'}>
            <legend className="sr-only">Call booking details</legend>
            <label>Name <input name="name" autoComplete="name" defaultValue={user?.name ?? ''} maxLength={200} required /></label>
            <label>Email <input name="email" type="email" autoComplete="email" defaultValue={user?.email ?? ''} maxLength={254} required /></label>
            <label>City <input name="city" autoComplete="address-level2" maxLength={100} required /></label>
            <label>Plan
              <select name="plan" defaultValue={initialPlan ?? ''}>
                <option value="">Help me choose</option>
                {planCallOptions.map(plan => <option value={plan.key} key={plan.key}>{plan.title}</option>)}
              </select>
            </label>
            <label>Preferred time in IST (optional)
              <select name="availability">
                <option value="">Any time</option>
                <option value="Weekday morning">Weekday morning</option>
                <option value="Weekday afternoon">Weekday afternoon</option>
                <option value="Weekday evening">Weekday evening</option>
                <option value="Weekend">Weekend</option>
              </select>
            </label>
            {status === 'error' && <p role="alert" className="hj-booking-error">We couldn’t send your request. Please try again.</p>}
            <button className="hj-button" type="submit">{status === 'sending' ? 'Sending…' : 'Request a call'}</button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
