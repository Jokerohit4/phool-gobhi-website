'use client';

import Link from 'next/link';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import { rememberJourney } from '@/lib/deferred-link';

// Download buttons that also tell the backend which journey the visitor was
// reading, so the app can preselect their goal.
export default function JourneyDownloadButtons({ buttonClass = 'hj-button' }: { buttonClass?: string }) {
  return (
    <>
      <Link className={buttonClass} href="/download/android" aria-label="Download Phool Gobhi for Android" onClick={() => rememberJourney('android')}>Download for Android</Link>
      <a className={buttonClass} href={APP_STORE_URL} aria-label="Download Phool Gobhi for iOS on the App Store" onClick={() => rememberJourney('ios')}>Download for iOS</a>
    </>
  );
}
