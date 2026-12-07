import ReportStory from '@/components/story/ReportStory';
import DiabetesPlans from '@/components/story/DiabetesPlans';

export default function StoryPage() {
  const androidUrl = '/download/android';
  const iosUrl = process.env.NEXT_PUBLIC_APP_STORE_URL || 'https://apps.apple.com/app/id6804278072';
  return (
    <>
      <ReportStory androidUrl={androidUrl} iosUrl={iosUrl} />
      <DiabetesPlans />
    </>
  );
}
