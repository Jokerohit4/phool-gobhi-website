'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { trackCta } from '@/lib/analytics';

type Props = Omit<ComponentProps<typeof Link>, 'onClick'> & { cta: string };

/** A link that records a `cta_clicked` event, for server components that cannot attach onClick. */
export default function TrackedLink({ cta, ...props }: Props) {
  return <Link {...props} onClick={() => trackCta(cta)} />;
}
