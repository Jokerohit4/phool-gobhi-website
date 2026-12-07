'use client';

import { WHATSAPP_URL } from '@/lib/contact';
import { APP_STORE_URL, detectPlatform, subscribeNoop, type Platform } from '@/lib/appDeepLink';
import { brandDescription, brandLogo, brandTagline } from '@/lib/brand';
import { useEffect, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function getPlatformServerSnapshot(): Platform {
  return 'other';
}

export default function AppLanding() {
  const platform = useSyncExternalStore(subscribeNoop, detectPlatform, getPlatformServerSnapshot);

  // Route phone visitors to the appropriate install option; desktop users can
  // choose from both links below.
  const storeUrl = platform === 'android' ? '/download/android' : platform === 'ios' ? APP_STORE_URL : '';

  useEffect(() => {
    if (!storeUrl) return;
    window.location.replace(storeUrl);
  }, [storeUrl]);

  return (
    <section className="relative min-h-[80vh] flex items-center section-padding dot-grid bg-cream-50 dark:bg-gray-950 overflow-hidden">
      <div className="container-custom max-w-3xl relative z-10 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28">
            <Image
              src={brandLogo}
              alt="Gobhi, the Phool Gobhi mascot"
              width={112}
              height={112}
              priority
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <p className="text-xs font-bold tracking-[0.25em] uppercase text-emerald-600 dark:text-emerald-400 mb-4">
          {brandTagline}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl mb-4">Get the Phool Gobhi app</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
          {brandDescription}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Link href="/download/android" className="btn-secondary inline-block text-center">
            Download Android APK
          </Link>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-block text-center">
            Download on the App Store
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/how-it-works" className="btn-primary inline-block">
            See how it works
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-block">
            💬 WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
