import { journeyShareImage, shareImageSize } from '@/lib/share-image';

export const runtime = 'nodejs';
export const alt = 'Start where you are. | Phool Gobhi';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return journeyShareImage('Weight management', 'Start where you are.', 'A free weekly plan, logging and support after missed days.');
}
