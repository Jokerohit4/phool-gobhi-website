import { journeyShareImage, shareImageSize } from '@/lib/share-image';

export const runtime = 'nodejs';
export const alt = 'Build muscle. Start for free. | Phool Gobhi';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return journeyShareImage('Build muscle', 'Build muscle. Start for free.', 'A home or gym plan, and how to progress your lifts.');
}
