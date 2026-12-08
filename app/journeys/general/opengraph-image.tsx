import { journeyShareImage, shareImageSize } from '@/lib/share-image';

export const runtime = 'nodejs';
export const alt = 'General health and fitness | Phool Gobhi';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return journeyShareImage('Everyday habits', 'General health and fitness', 'Plan workouts, log meals and habits, and meet a fitness buddy.');
}
