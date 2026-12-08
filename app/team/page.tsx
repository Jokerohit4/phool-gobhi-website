import Link from 'next/link';
import { brandTagline, founderLinkedIn } from '@/lib/brand';
import { WHATSAPP_URL } from '@/lib/contact';

export default function TeamPage() {
  return (
    <div className="bg-cream-50 dark:bg-gray-950">
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <p className="mb-4 text-sm font-bold text-emerald-700 dark:text-emerald-300">{brandTagline}</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">Meet the founder</h1>
          <p className="max-w-2xl text-lg text-gray-700 dark:text-gray-300">
            We’re building Phool Gobhi in Gurugram for people managing prediabetes and type 2 diabetes who want a practical next step for their meals and strength sessions.
          </p>
          <article className="card-premium mt-9 space-y-4 p-7 sm:p-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Rohitashwa Singh</h2>
            <p className="font-semibold text-emerald-700 dark:text-emerald-300">Founder and app developer</p>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Rohitashwa started Phool Gobhi to bring everyday wellness decisions into one place. He builds the app around questions people can act on. What should I do this week? What have I actually done? What can I take into my next conversation with my doctor?
            </p>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              As the platform’s Grievance Officer, he can be reached at <a className="underline" href="mailto:hello@phoolgobhi.com">hello@phoolgobhi.com</a> or on <a className="underline" href={WHATSAPP_URL}>WhatsApp</a>.
            </p>
            <a className="font-semibold text-emerald-700 underline dark:text-emerald-300" href={founderLinkedIn}>Rohitashwa on LinkedIn</a>
          </article>
          <p className="mt-8 text-gray-700 dark:text-gray-300">Want to help people build routines they can stick with?</p>
          <Link href="/careers" className="btn-primary mt-4 inline-block">Explore open roles</Link>
        </div>
      </section>
    </div>
  );
}
