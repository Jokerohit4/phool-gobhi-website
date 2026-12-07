import type { Metadata } from 'next';
import { gatewayFetch } from '@/lib/gateway-client';
import ReviewForm from '@/components/testimonials/ReviewForm';
import { APP_STORE_URL } from '@/lib/appDeepLink';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Phool Gobhi App Reviews',
  description: 'Read reviews from Phool Gobhi users or share your experience with the app.',
  alternates: { canonical: '/testimonials' },
};

interface PlatformReview {
  id: number;
  rating: number;
  comment: string | null;
  customerName: string;
}

export default async function TestimonialsPage() {
  const reviews = await gatewayFetch<{ data: PlatformReview[] }>('/api/auth/platform-reviews')
    .then((res) => res.data)
    .catch(() => null);

  return (
    <div className="section-padding container-custom flex flex-col gap-12">
      <div className="text-center flex flex-col gap-3">
        <h1 className="font-display text-5xl text-stroke stroke-terracotta">Phool Gobhi app reviews</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Read what people say about using the app, or tell us how it worked for you.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-300" href={APP_STORE_URL}>See App Store ratings</a>
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-300" href="#share-review">Share your experience</a>
        </div>
      </div>

      {reviews?.length ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.id} className="card-premium p-6 flex flex-col gap-3">
              <div className="text-yellow-400 text-lg" aria-label={`${r.rating} out of 5 stars`}>
                {'★'.repeat(r.rating)}
                <span className="text-gray-300 dark:text-gray-700">{'★'.repeat(5 - r.rating)}</span>
              </div>
              {r.comment && <p className="text-gray-700 dark:text-gray-300">&ldquo;{r.comment}&rdquo;</p>}
              <p className="text-sm font-medium text-gray-500">{r.customerName}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          {reviews === null ? 'Website reviews are temporarily unavailable.' : 'Be the first to share a review on the website.'}
        </p>
      )}

      <div id="share-review" className="scroll-mt-24"><ReviewForm /></div>
    </div>
  );
}
