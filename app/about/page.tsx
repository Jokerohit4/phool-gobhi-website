import Link from 'next/link';
import { APP_STORE_URL } from '@/lib/appDeepLink';
import { brandAudience, brandTagline } from '@/lib/brand';

const BUILDING = [
  {
    title: 'A plan for today',
    body: 'A daily plan shaped around your routine and the history you choose to track.',
  },
  {
    title: 'A health picture over time',
    body: 'A clearer view of how your measurements are changing, with context around the trend rather than one reading on its own.',
  },
  {
    title: 'Trends and next steps',
    body: 'When your numbers or habits shift over time, a practical next step to consider that week. Not a diagnosis.',
  },
  {
    title: 'Regular check-ins',
    body: 'We are developing scheduled lab tests and access to clinical review. Ask the team what your plan includes in your city.',
  },
  {
    title: 'Movement that fits your life',
    body: 'Gym and trainer access through partner gyms, brought together under one membership.',
  },
];

const SAFETY_NOTES = [
  'Phool Gobhi does not diagnose conditions or estimate your odds of getting a disease.',
  'It is a health companion for everyday choices and a way to organize information for a conversation with your doctor. It is not a doctor and does not replace one.',
  'If you have an emergency, call your local emergency number. Do not wait for an app signal.',
];

export default function AboutPage() {
  const androidUrl = '/download/android';
  const iosUrl = APP_STORE_URL;

  return (
    <div className="bg-cream-50 dark:bg-gray-950">
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            {brandAudience}
          </p>
          <h1 className="mb-6 max-w-3xl text-4xl font-semibold leading-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            {brandTagline}
          </h1>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <p>
              A borderline HbA1c or a diagnosis usually comes with a list of things to do and very little way to
              tell whether any of it is working. You change your meals, start moving more, and then wait for the
              next report. A lower weight, a bigger lift or one good week each shows only part of the picture.
            </p>
            <p>
              We&apos;re Phool Gobhi. We help you log the Indian meals you actually eat and the strength sessions you
              do, keep your lab reports in one place, and compare dated results over 90 days, so you can see what
              changed and what to try next.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom max-w-5xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Our direction
            </p>
            <h2 className="mb-4 text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl">
              What we&apos;re building
            </h2>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              These are the pieces we want to bring together in one membership:
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {BUILDING.map((item, index) => (
              <li key={item.title} className="card-premium p-6 sm:p-7">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="leading-relaxed text-gray-600 dark:text-gray-300">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Clear boundaries
            </p>
            <h2 className="mb-5 text-3xl font-semibold text-gray-900 dark:text-white">What we are not</h2>
            <ul className="space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
              {SAFETY_NOTES.map((note) => <li key={note}>{note}</li>)}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Phool Gobhi does not provide medical advice, diagnosis, or treatment. Talk to a doctor about any
              health concern.
            </p>
          </div>

          <div className="rounded-3xl border border-cream-200 bg-cream-100 p-7 dark:border-gray-800 dark:bg-gray-900 sm:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Your information
            </p>
            <h2 className="mb-4 text-3xl font-semibold text-gray-900 dark:text-white">How we handle your data</h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              We&apos;ll ask for clear consent before collecting health information and work to protect it. You can
              withdraw consent or request deletion. Our{' '}
              <Link href="/policies/privacy" className="font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300">
                Privacy Policy
              </Link>{' '}
              explains your rights and the data practices of the current service. Health-specific details are still
              being finalized and will be shared before those features launch. Some records may need to be retained
              where the law requires it.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Why we started here
            </p>
            <h2 className="mb-4 text-3xl font-semibold text-gray-900 dark:text-white">Make it easier to keep going</h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              We started with people who are new to exercise. A few weeks into a new routine, it can be hard to know
              what progress looks like or what to focus on next. We want to help people stay on track and understand
              what their numbers may be telling them, while there&apos;s still time to make informed choices.
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Who we&apos;re for
            </p>
            <h2 className="mb-4 text-3xl font-semibold text-gray-900 dark:text-white">For people who already know their numbers</h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              People managing prediabetes or type 2 diabetes who want to see whether what they&apos;re doing is
              working. We&apos;re starting in Gurugram.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="card-premium flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" aria-hidden="true">
              RS
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
                A note from our founder
              </p>
              <h2 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">Rohitashwa Singh</h2>
              <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                We began by making gym access more flexible. I&apos;m building Phool Gobhi toward a more connected
                way to understand everyday health, with useful context and a practical next step.
              </p>
              <Link href="/team" className="mt-3 inline-flex font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300">
                Meet the founder
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-100 dark:bg-gray-900">
        <div className="container-custom max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Get started
          </p>
          <h2 className="mb-4 text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl">Get the Phool Gobhi app</h2>
          <p className="mx-auto mb-7 max-w-2xl leading-relaxed text-gray-700 dark:text-gray-300">
            We&apos;re opening access in stages. Download the app to explore Phool Gobhi and see what&apos;s available
            in your area.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a href={androidUrl} className="btn-primary inline-flex justify-center">
              Download Android APK
            </a>
            <a href={iosUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex justify-center">
              Download on the App Store
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="company-details-heading">
        <div className="container-custom max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Company details
          </p>
          <h2 id="company-details-heading" className="mb-5 text-2xl font-semibold text-gray-900 dark:text-white">
            Brassikore Technologies Private Limited
          </h2>
          <dl className="grid gap-x-6 gap-y-3 text-gray-700 dark:text-gray-300 sm:grid-cols-[11rem_1fr]">
            <dt className="font-semibold text-gray-900 dark:text-white">Brand</dt>
            <dd>Phool Gobhi</dd>
            <dt className="font-semibold text-gray-900 dark:text-white">CIN</dt>
            <dd>U62011UP2026PTC256007</dd>
            <dt className="font-semibold text-gray-900 dark:text-white">Registered office</dt>
            <dd>
              C/O Sandya, Lata Bhawan, Azad Nagar Rustampur, Shivpuri New Colony, Gorakhpur Sadar, Gorakhpur 273016,
              Uttar Pradesh, India
            </dd>
            <dt className="font-semibold text-gray-900 dark:text-white">Contact</dt>
            <dd>
              <a href="mailto:hello@phoolgobhi.com" className="font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-300">
                hello@phoolgobhi.com
              </a>
            </dd>
          </dl>
        </div>
      </section>
    </div>
  );
}
