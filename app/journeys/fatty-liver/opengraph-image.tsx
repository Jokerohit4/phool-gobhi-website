import { journeyShareImage, shareImageSize } from '@/lib/share-image';

export const runtime = 'nodejs';
export const alt = 'Fatty liver can be easy to miss. | Phool Gobhi';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return journeyShareImage('Fatty liver support', 'Fatty liver can be easy to miss.', 'Upload a report, request a test or explore a personalised plan.');
}
