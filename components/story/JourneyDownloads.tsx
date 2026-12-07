import Link from 'next/link';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import AppStoreLinks from '@/components/AppStoreLinks';

export function JourneyDownloadButtons({ buttonClass = 'hj-button' }: { buttonClass?: string }) {
  const iosUrl = APP_STORE_URL || 'https://apps.apple.com/app/id6804278072';

  return (
    <>
      <Link className={buttonClass} href="/download/android" aria-label="Download Phool Gobhi for Android">Download for Android</Link>
      <a className={buttonClass} href={iosUrl} aria-label="Download Phool Gobhi for iOS on the App Store">Download for iOS</a>
    </>
  );
}

export default function JourneyDownloads() {
  return (
    <section id="download-app" className="hj-journey-downloads" aria-labelledby="journey-download-title">
      <h2 id="journey-download-title">Download the Phool Gobhi app</h2>
      <AppStoreLinks
        className="hj-store-links"
        androidUrl="/download/android"
        iosUrl={APP_STORE_URL || 'https://apps.apple.com/app/id6804278072'}
      />
    </section>
  );
}
