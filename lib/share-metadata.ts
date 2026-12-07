import type { Metadata } from 'next';

type ShareImage = { url: string; alt: string };

const defaultImage: ShareImage = { url: '/opengraph-image', alt: 'Phool Gobhi' };

export function shareMetadata(
  title: string,
  description: string,
  path: string,
  image: ShareImage = defaultImage,
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: { title, description, url: path, siteName: 'Phool Gobhi', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
