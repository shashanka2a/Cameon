import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import {
  FeaturePageViewTracker,
  TrackedAppStoreLink,
} from '@/components/TrackedLinks';
import {
  APP_STORE_URL,
  FEATURE_LANDING_PAGES,
  SOCIAL_LINKS,
} from '@/lib/seo-data';

export function FeaturePageShell({
  featureKey,
  breadcrumbLabel,
  children,
}: {
  featureKey: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <FeaturePageViewTracker feature={featureKey} />

      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Primary navigation"
        >
          <Logo priority />
          <div className="hidden items-center gap-7 text-sm text-[#bcbab4] md:flex">
            {FEATURE_LANDING_PAGES.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="min-h-11 flex items-center transition-colors hover:text-white"
              >
                {item.shortLabel}
              </Link>
            ))}
            <Link
              href="/#pricing"
              className="min-h-11 flex items-center transition-colors hover:text-white"
            >
              Pricing
            </Link>
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location={`feature_header_${featureKey}`}
            secondaryEvent="feature_cta_click"
            className="flex min-h-11 items-center gap-3 rounded-full bg-[#f2efe9] px-5 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#e63946]"
            />
            Get Cameon
            <Icon name="arrow" className="!h-4 !w-4" />
          </TrackedAppStoreLink>
        </nav>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-12 lg:px-10 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#a8a6a0]"
        >
          <Link href="/" className="hover:text-white">
            Cameon
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#e63946]">{breadcrumbLabel}</span>
        </nav>

        {children}

        <section
          aria-label="Explore more Cameon guides"
          className="mt-16 border-t border-[#2e2e2b] pt-12"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
            EXPLORE CAMEON CAPABILITIES
          </p>
          <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-3xl">
            Every workflow inside one camera.
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {FEATURE_LANDING_PAGES.map((guide) => (
              <Link
                key={guide.path}
                href={guide.path}
                className="group rounded-2xl border border-[#32322f] bg-[#20201f] p-5 transition-colors duration-300 hover:border-[#626059] hover:bg-[#252523]"
              >
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#e63946]">
                  GUIDE ↗
                </p>
                <h3 className="text-base font-medium text-[#f2efe9] group-hover:text-white">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#a8a6a0]">
                  {guide.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-label="Download Cameon on the App Store"
          className="mt-14 rounded-2xl border border-[#3a3936] bg-[#232323] p-7 md:flex md:items-center md:justify-between md:p-10"
        >
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[34px]">
              Film once. Deliver everywhere.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#c8c5be]">
              Available for iPhone and iPad. Start with free HD recording and
              watermark-free local exports—no account required.
            </p>
          </div>
          <div className="mt-6 flex flex-col items-start md:mt-0 md:items-end">
            <TrackedAppStoreLink
              href={APP_STORE_URL}
              location={`feature_bottom_${featureKey}`}
              secondaryEvent="feature_cta_click"
              ariaLabel="Download Cameon on the App Store"
              className="inline-flex h-[58px] min-w-[200px] items-center justify-center gap-3 rounded-[11px] border border-[#a6a6a6]/80 bg-black px-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-[#0d0d0d]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 shrink-0 fill-current"
                aria-hidden="true"
              >
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
              </svg>
              <span className="flex flex-col text-left">
                <span className="text-[10px] font-medium leading-none tracking-[0.02em] text-white/90">
                  Download on the
                </span>
                <span className="mt-0.5 text-[19px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                  App Store
                </span>
              </span>
            </TrackedAppStoreLink>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#a8a6a0]">
              iPhone &amp; iPad · No Watermarks
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1200px] border-t border-[#2c2c2a] px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#a8a6a0]">
          <span>
            © {new Date().getFullYear()} CAMEON. MADE FOR YOUR POINT OF VIEW.
          </span>
          <div className="flex flex-wrap gap-6 font-sans text-sm text-[#c2beb6]">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/support" className="hover:text-white">
              Support
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Instagram ↗
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              TikTok ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
