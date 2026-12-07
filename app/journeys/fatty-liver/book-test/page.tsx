import type { Metadata } from 'next';
import Link from 'next/link';
import TestBookingForm from './TestBookingForm';

export const metadata: Metadata = {
  title: 'Request a lab test · Phool Gobhi',
  robots: { index: false },
};

export default function BookTestPage() {
  return (
    <div className="hj-shell hj-booking">
      <Link className="hj-text-button" href="/journeys/fatty-liver#report-options">← Back to reports and testing</Link>
      <h1>Request a lab test</h1>
      <p>Tell us where and when you’d prefer to get tested. We’ll follow up by email to discuss the test, confirm availability and arrange a time.</p>
      <TestBookingForm />
    </div>
  );
}
