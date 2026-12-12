import { NextResponse } from 'next/server';
import { gatewayFetch } from '@/lib/gateway-client';

// Public, unauthenticated, no cookies: it only passes a visitor's chosen journey
// and address to the backend, which stores a salted hash for 48 hours. The
// browser never talks to the gateway, so this server is the only place that can
// say which address the visitor is on. Failure is silent by design: a missing
// hand-off must never get in the way of a download.
const JOURNEYS = ['weight', 'build-muscle', 'general', 'fatty-liver', 'diabetes'];
const PLATFORMS = ['android', 'ios'];

export async function POST(req: Request) {
  let body: { journey?: unknown; platform?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return new NextResponse(null, { status: 202 });
  }
  const { journey, platform } = body;
  if (typeof journey !== 'string' || typeof platform !== 'string' || !JOURNEYS.includes(journey) || !PLATFORMS.includes(platform)) {
    return new NextResponse(null, { status: 202 });
  }
  // Vercel puts the visitor first in x-forwarded-for.
  const clientIp = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || req.headers.get('x-real-ip') || '';
  if (clientIp) {
    try {
      await gatewayFetch('/api/auth/deferred-link', { method: 'POST', body: { journey, platform, clientIp } });
    } catch {
      // Best effort.
    }
  }
  return new NextResponse(null, { status: 202 });
}
