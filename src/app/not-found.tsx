import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import { APP_STORE_URL, FEATURE_LANDING_PAGES } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: {
    absolute: 'Page Not Found | Cameon',
  },
  description:
    'The page you are looking for could not be found on Cameon. Explore Cameon features or download Cameon on the App Store.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Primary navigation"
        >
          <Logo priority />
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 rounded-full border border-[#4b4b47] px-5 text-sm font-medium text-[#f2efe9] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#777268] hover:bg-[#232323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
          >
            <Icon name="arrow" className="!h-4 !w-4 rotate-180" />
            Back to Cameon
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-[960px] px-6 py-20 lg:px-10 lg:py-28">
        <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
          ERROR 404 / OUT OF FRAME
        </p>
        <h1 className="text-[clamp(36px,5.5vw,64px)] font-semibold leading-[1.05] tracking-[-0.06em]">
          This frame is out of view.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[#c8c5be]">
          The page you requested could not be found. Return to Cameon home or
          jump directly to our dual-format recording, front-and-back camera, or
          voice teleprompter guides.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#f2efe9] px-6 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
          >
            Go to Homepage
            <Icon name="arrow" className="!h-4 !w-4" />
          </Link>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-[#4b4b47] px-6 text-sm font-medium text-[#f2efe9] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#777268] hover:bg-[#232323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
          >
            Download on the App Store
            <Icon name="arrow" className="!h-4 !w-4" />
          </a>
        </div>

        <section
          aria-label="Popular Cameon guides"
          className="mt-16 grid gap-4 md:grid-cols-3"
        >
          {FEATURE_LANDING_PAGES.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="group rounded-2xl border border-[#32322f] bg-[#20201f] p-5 transition-colors duration-300 hover:border-[#626059] hover:bg-[#252523]"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#e63946]">
                GUIDE ↗
              </p>
              <h2 className="text-base font-medium text-[#f2efe9] group-hover:text-white">
                {page.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#a8a6a0]">
                {page.summary}
              </p>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
