import Link from 'next/link';
import { WHATSAPP_URL } from '@/lib/contact';
import TrackedLink from './TrackedLink';
import { brandInstagram, brandLinkedIn } from '@/lib/brand';

const links = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/testimonials', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
  { href: '/policies/privacy', label: 'Privacy' },
  { href: '/policies/terms', label: 'Terms' },
  { href: '/policies/delete-account', label: 'Delete account' },
];

export default function JourneyFooter() {
  return (
    <footer className="relative z-[70] border-t border-cream-200 bg-cream-50 text-gray-700 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
      <div className="container-custom flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-bold text-emerald-800 hover:underline dark:text-emerald-300">
          Phool Gobhi
        </Link>
        <nav aria-label="Company and policies">
          <ul className="flex flex-wrap gap-x-5 text-sm font-medium">
            {links.map(({ href, label }) => (
              <li key={href}><Link href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</Link></li>
            ))}
            <li><TrackedLink cta="whatsapp_journey_footer" href={WHATSAPP_URL} className="inline-flex min-h-11 items-center hover:underline">WhatsApp</TrackedLink></li>
            <li><a href={brandLinkedIn} className="inline-flex min-h-11 items-center hover:underline">LinkedIn</a></li>
            <li><a href={brandInstagram} className="inline-flex min-h-11 items-center hover:underline">Instagram</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
