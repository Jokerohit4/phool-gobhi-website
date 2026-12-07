import Image from 'next/image';
import Link from 'next/link';
import ThemeSwitch from '@/components/ThemeSwitch';

export default function JourneyHeader() {
  return (
      <header className="hj-header">
        <div className="hj-shell">
          <Link href="/" className="hj-brand" aria-label="Phool Gobhi home">
            <Image src="/gobhi/gobhi.png" width={38} height={38} alt="" />
            <span>phool<br />gobhi</span>
          </Link>
          <nav aria-label="Site">
            <ThemeSwitch />
            <Link href="/app" className="hj-button hj-button-small">Get the app <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>
  );
}
