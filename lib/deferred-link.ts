// Remembers which journey a visitor was reading when they tapped "Download", so
// the app can preselect their goal on first launch. The server keeps only a
// salted hash of their address for 48 hours; see the backend's
// services/auth-service/services/deferredLinkService.js.

export type DeferredJourney = 'weight' | 'build-muscle' | 'general' | 'fatty-liver' | 'diabetes';
export type DeferredPlatform = 'android' | 'ios';

/** The journey a page belongs to, or null for pages that are not part of one. */
export function journeyFromPath(pathname: string): DeferredJourney | null {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '');
  const match = /^\/journeys\/([a-z-]+)/.exec(path);
  if (match) {
    const name = match[1];
    if (name === 'weight' || name === 'build-muscle' || name === 'general' || name === 'fatty-liver') return name;
    return null;
  }
  return path === '/story' || path.startsWith('/story/') ? 'diabetes' : null;
}

/** Fire-and-forget; never throws and never delays the download. */
export function rememberJourney(platform: DeferredPlatform): void {
  try {
    const journey = journeyFromPath(window.location.pathname);
    if (!journey) return;
    void fetch('/api/deferred-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ journey, platform }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // The download matters more than the hand-off.
  }
}
