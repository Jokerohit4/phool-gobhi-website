import type { Metadata } from 'next';
import GymDetailClient from '@/components/gyms/GymDetailClient';
import JsonLd from '@/components/JsonLd';
import { gatewayFetch } from '@/lib/gateway-client';
import type { Gym } from '@/lib/types';

async function fetchGym(id: string): Promise<Gym | null> {
  try {
    const { data } = await gatewayFetch<{ data: Gym }>(`/api/gyms/${id}`);
    return data;
  } catch {
    return null;
  }
}

function gymJsonLd(gym: Gym, id: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: gym.name,
    description: gym.description || undefined,
    url: `https://www.phoolgobhi.com/gyms/${id}`,
    image: gym.images?.find((img) => img.mediaType !== 'video')?.url,
    telephone: gym.phone || undefined,
    priceRange: `₹${gym.sessionPrice}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: gym.address,
      addressLocality: gym.city,
      addressRegion: gym.state,
      addressCountry: 'IN',
    },
    ...(gym.ratingCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: gym.rating,
            reviewCount: gym.ratingCount,
          },
        }
      : {}),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const gym = await fetchGym(id);
  if (!gym) {
    // Gateway unreachable / gym not found — fall back to generic metadata.
    return {
      title: 'Gym Details | Phool Gobhi',
      description: 'Explore training facilities at participating Gurugram gyms and find a place that fits your strength routine.',
    };
  }
  const title = `${gym.name} in ${gym.city} | Phool Gobhi`;
  const description = gym.description
    ? gym.description.slice(0, 155)
    : `Explore facilities, training options, and booking details for ${gym.name} in ${gym.city}.`;
  return {
    title,
    description,
    alternates: { canonical: `/gyms/${id}` },
  };
}

export default async function GymDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const gym = await fetchGym(id);
  return (
    <>
      {gym && <JsonLd data={gymJsonLd(gym, id)} />}
      <GymDetailClient gymId={id} />
    </>
  );
}
