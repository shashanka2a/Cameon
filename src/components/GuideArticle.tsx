import Image from 'next/image';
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
  type FaqItem,
} from '@/lib/seo-data';

export interface GuideStep {
  title: string;
  detail: string;
}

export interface GuideTroubleshootingItem {
  issue: string;
  fix: string;
}

export function GuideArticle({
  featureKey,
  currentPath,
  breadcrumbLabel,
  title,
  readTime,
  updatedLabel = 'Updated December 2026',
  intro,
  steps,
  tips,
  troubleshooting,
  faqs,
  children,
}: {
  featureKey: string;
  currentPath: string;
  breadcrumbLabel: string;
  title: string;
  readTime: string;
  updatedLabel?: string;
  intro: string;
  steps: readonly GuideStep[];
  tips: readonly string[];
  troubleshooting: readonly GuideTroubleshootingItem[];
  faqs: readonly FaqItem[];
  children?: React.ReactNode;
}) {
  const relatedGuides = FEATURE_LANDING_PAGES.filter(
    (g) => g.path !== currentPath,
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <FeaturePageViewTracker feature={featureKey} />

      {/* Existing Cameon Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#1a1a1a]/92 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-[58px] max-w-[1328px] items-center justify-between px-5 min-[768px]:h-20 min-[768px]:px-6 lg:px-10"
          aria-label="Primary navigation"
        >
          <Logo priority compactOnMobile />
          <div className="hidden items-center gap-8 text-sm text-[#c8c5be] min-[768px]:flex">
            {FEATURE_LANDING_PAGES.map((item) => {
              const isCurrent = item.path === currentPath;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex min-h-11 items-center transition-colors hover:text-white ${isCurrent ? 'font-medium text-white' : ''}`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
            <Link
              href="/#download"
              className="flex min-h-11 items-center transition-colors hover:text-white"
            >
              Pricing
            </Link>
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location={`guide_header_${featureKey}`}
            secondaryEvent="feature_cta_click"
            className="flex min-h-[34px] items-center rounded-full bg-white px-3.5 text-[12px] font-semibold text-black shadow-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] motion-reduce:transform-none min-[768px]:min-h-11 min-[768px]:gap-2.5 min-[768px]:px-5 min-[768px]:text-sm"
          >
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rounded-full bg-[#e63946] min-[768px]:inline-block"
            />
            <span className="min-[768px]:hidden">Get App</span>
            <span className="hidden min-[768px]:inline">Get Cameon</span>
            <Icon
              name="arrow"
              className="hidden !h-3.5 !w-3.5 min-[768px]:block"
            />
          </TrackedAppStoreLink>
        </nav>
      </header>

      <main className="mx-auto max-w-[760px] px-5 pb-16 pt-8 min-[768px]:pb-24 min-[768px]:pt-12">
        <article>
          {/* Compact Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] text-[#a8a6a0]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Cameon
            </Link>
            <span aria-hidden="true" className="text-[#66645e]">
              /
            </span>
            <Link
              href="/#features"
              className="transition-colors hover:text-white"
            >
              Guides
            </Link>
            <span aria-hidden="true" className="text-[#66645e]">
              /
            </span>
            <span className="text-[#d8d5ce]">{breadcrumbLabel}</span>
          </nav>

          {/* Editorial Title + Direct Introductory Answer */}
          <header className="pb-8 border-b border-white/[0.08]">
            <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#f5f5f3] sm:text-[32px] min-[768px]:text-[40px]">
              {title}
            </h1>
            <p className="mt-3 text-[13px] text-[#a8a6a0]">
              {updatedLabel} · {readTime}
            </p>
            <p className="mt-6 text-[16px] leading-[1.6] text-[#e0ddd6] min-[768px]:text-[18px]">
              {intro}
            </p>
          </header>

          {/* Article-specific educational content, visuals, tables, diagrams */}
          {children}

          {/* Step-by-Step Instructions */}
          <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
            <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
              Step-by-step instructions
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.16] font-mono text-[12px] font-medium text-[#f5f5f3]"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold leading-[1.4] text-[#f5f5f3] min-[768px]:text-[17px]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[16px] leading-[1.6] text-[#d8d5ce]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Practical Tips */}
          <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
            <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
              Practical tips
            </h2>
            <ul className="mt-5 space-y-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
              {tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e63946]"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Common Mistakes / Troubleshooting */}
          <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
            <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
              Common mistakes and troubleshooting
            </h2>
            <dl className="mt-5 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {troubleshooting.map((row) => (
                <div key={row.issue} className="py-4">
                  <dt className="text-[16px] font-semibold leading-[1.4] text-[#f5f5f3]">
                    {row.issue}
                  </dt>
                  <dd className="mt-1 text-[16px] leading-[1.6] text-[#d8d5ce]">
                    {row.fix}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Relevant FAQs */}
          <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
            <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
              Frequently asked questions
            </h2>
            <div className="mt-5 space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-[16px] font-semibold leading-[1.4] text-[#f5f5f3] min-[768px]:text-[17px]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.6] text-[#d8d5ce]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Guides */}
          <section
            aria-label="Related guides"
            className="border-t border-white/[0.08] py-8"
          >
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#f5f5f3]">
              Related guides
            </h2>
            <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {relatedGuides.map((guide) => (
                <li key={guide.path}>
                  <Link
                    href={guide.path}
                    className="group flex items-center justify-between gap-4 py-3.5 text-[16px] transition-colors hover:text-white"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-[#f5f5f3] group-hover:underline group-hover:decoration-[#e63946] group-hover:underline-offset-4">
                        {guide.title}
                      </span>
                      <span className="mt-0.5 block text-[14px] leading-[1.5] text-[#a8a6a0]">
                        {guide.summary}
                      </span>
                    </span>
                    <Icon
                      name="arrow"
                      className="!h-4 !w-4 shrink-0 text-[#a8a6a0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#e63946]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Single Compact App Store CTA */}
          <section
            aria-label="Download Cameon"
            className="border-t border-white/[0.08] pt-8"
          >
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[16px] font-semibold text-[#f5f5f3]">
                  Try this workflow in Cameon
                </p>
                <p className="mt-0.5 text-[14px] text-[#a8a6a0]">
                  Free HD starter on iPhone &amp; iPad · No watermark
                </p>
              </div>
              <TrackedAppStoreLink
                href={APP_STORE_URL}
                location={`guide_footer_${featureKey}`}
                secondaryEvent="feature_cta_click"
                ariaLabel="Download Cameon on the App Store"
                className="inline-flex h-[46px] shrink-0 items-center gap-2.5 rounded-[10px] border border-[#a6a6a6] bg-white px-4 text-black shadow-sm transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 fill-current text-black"
                  aria-hidden="true"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
                </svg>
                <span className="flex flex-col text-left leading-none">
                  <span className="text-[9px] font-medium text-black/80">
                    Download on the
                  </span>
                  <span className="mt-0.5 text-[15px] font-semibold tracking-[-0.02em] text-black">
                    App Store
                  </span>
                </span>
              </TrackedAppStoreLink>
            </div>
          </section>
        </article>
      </main>

      {/* Existing Minimal Cameon Footer */}
      <footer className="mx-auto max-w-[1328px] border-t border-white/[0.08] px-5 pb-[calc(28px+env(safe-area-inset-bottom))] pt-8 min-[768px]:px-6 min-[768px]:py-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#c8c5be] min-[768px]:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/support" className="transition-colors hover:text-white">
              Support
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram ↗
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              TikTok ↗
            </a>
          </nav>
        </div>
        <p className="mt-4 font-mono text-[11px] text-[#a8a6a0]">
          © {new Date().getFullYear()} CAMEON · DESIGNED TO SEE DIFFERENTLY.
        </p>
      </footer>
    </div>
  );
}

/**
 * Compact, centered editorial figure wrapper for real app screenshots or cropped UI details.
 */
export function GuideFigure({
  src,
  alt,
  width,
  height,
  caption,
  maxWidthClass = 'max-w-[260px]',
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  maxWidthClass?: string;
  priority?: boolean;
}) {
  return (
    <figure className="my-8 flex flex-col items-center">
      <div className={`w-full overflow-hidden rounded-[14px] border border-white/[0.1] bg-[#111110] ${maxWidthClass}`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes="(max-width: 768px) 85vw, 440px"
          className="h-auto w-full object-contain"
        />
      </div>
      <figcaption className="mt-3 max-w-[520px] text-center text-[13px] leading-[1.5] text-[#a8a6a0]">
        {caption}
      </figcaption>
    </figure>
  );
}
