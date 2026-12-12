import { APP_STORE_URL } from '@/lib/appDeepLink';
import AppStoreLinks from '@/components/AppStoreLinks';

export { default as JourneyDownloadButtons } from './JourneyDownloadButtons';

export default function JourneyDownloads() {
  return (
    <section id="download-app" className="hj-journey-downloads" aria-labelledby="journey-download-title">
      <h2 id="journey-download-title">Download the Phool Gobhi app</h2>
      <AppStoreLinks
        className="hj-store-links"
        androidUrl="/download/android"
        iosUrl={APP_STORE_URL}
      />
    </section>
  );
}
