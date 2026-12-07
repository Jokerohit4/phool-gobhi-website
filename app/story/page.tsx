import ReportStory from '@/components/story/ReportStory';
import DiabetesPlans from '@/components/story/DiabetesPlans';
import { APP_STORE_URL } from '@/lib/appDeepLink';

export default function StoryPage() {
  const androidUrl = '/download/android';
  return (
    <>
      <ReportStory androidUrl={androidUrl} iosUrl={APP_STORE_URL} />
      <DiabetesPlans />
    </>
  );
}
