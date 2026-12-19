'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { Logo } from './Logo';
import { HeroPhoneMockup } from './HeroPhoneMockup';
import { FeaturesShowcase } from './FeaturesShowcase';
import { AppStoreBadge } from './AppStoreBadge';
import { TrackedAppStoreLink } from './TrackedLinks';
import { trackEvent } from '@/lib/analytics';
import {
  APP_STORE_URL,
  FAQ_ITEMS,
  FEATURE_LANDING_PAGES,
  SOCIAL_LINKS,
} from '@/lib/seo-data';

function useMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = Array.from(
      document.querySelectorAll('article, main section h2, [data-reveal]'),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || reduced.matches) return;
          const idx = targets.indexOf(entry.target);
          const delay = Math.min(Math.max(idx, 0) * 45, 220);
          entry.target.animate(
            [
              { opacity: 0.72, transform: 'translateY(18px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 420,
              delay,
              easing: 'cubic-bezier(.16,1,.3,1)',
              fill: 'both',
            },
          );
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 },
    );

    targets.forEach((el) => observer.observe(el));

    const updateProgress = () => {
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        '--page-progress',
        `${height > 0 ? window.scrollY / height : 0}`,
      );
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);
}

const COMPACT_PLANS = [
  {
    name: 'Weekly',
    price: '$3.99/wk',
    note: '3-day free trial',
    highlight: false,
  },
  {
    name: 'Monthly',
    price: '$7.99/mo',
    note: 'Flexible monthly',
    highlight: false,
  },
  {
    name: 'Yearly',
    price: '$24.99/yr',
    note: 'Save 74% ($2.08/mo)',
    highlight: true,
  },
] as const;

const HERO_LINES = ['One take.', 'Two formats'] as const;

export function CameonLanding() {
  useMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleToggleFaq = (idx: number, question: string) => {
    const isOpening = openFaq !== idx;
    setOpenFaq(isOpening ? idx : null);
    if (isOpening) {
      trackEvent('faq_expand', { question, location: 'homepage_faq' });
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-[var(--page-progress,0)] bg-[#e63946]"
      />

      {/* Minimal Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-16 max-w-[1328px] items-center justify-between px-5 md:h-20 md:px-6 lg:px-10"
          aria-label="Main navigation"
        >
          <Logo priority />
          <div className="hidden gap-8 text-sm text-[#c8c5be] md:flex">
            {[
              { label: 'Features', href: '#features' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Pricing', href: '#download' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative flex min-h-11 items-center transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
              >
                {item.label}
                <span className="absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-[#e63946] transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </a>
            ))}
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location="header_nav"
            className="flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-black shadow-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] md:min-h-11 md:gap-2.5 md:px-5 md:text-sm"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
            />
            Get Cameon
            <Icon name="arrow" className="!h-3.5 !w-3.5" />
          </TrackedAppStoreLink>
        </nav>
      </header>

      <main>
        {/* Hero Section with Animated Camera Preview */}
        <section className="relative mx-auto max-w-[1328px] px-5 pb-4 pt-5 md:px-6 md:pb-8 md:pt-10 lg:px-10">
          <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative z-10">
              <p className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.02em] text-[#dad7d0] md:mb-5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.5s_ease-in-out_infinite]"
                />
                Dual Camera for iPhone &amp; iPad
              </p>

              <h1 className="text-[clamp(40px,8.5vw,80px)] font-semibold leading-[1.03] tracking-[-0.065em] text-[#f5f5f3]">
                {HERO_LINES.map((line, i) => (
                  <span
                    key={line}
                    className={`block overflow-hidden pb-0.5 ${i === 1 ? 'text-[#c2beb6]' : ''}`}
                  >
                    <span
                      className="block motion-safe:animate-[type-enter_0.95s_cubic-bezier(.16,1,.3,1)_both]"
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      {line}
                      {i === 0 ? ' ' : ''}
                      {i === 1 && (
                        <>
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#e63946] align-baseline md:h-4 md:w-4"
                          />
                          <span className="sr-only">.</span>
                        </>
                      )}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="mt-3 max-w-[460px] text-[15px] leading-6 text-[#d5d2cb] md:mt-5 md:text-[17px] md:leading-7">
                Record vertical and horizontal videos at the same time. Capture
                your reaction, follow your script and shoot in 4K with Cameon.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-7">
                <AppStoreBadge
                  href={APP_STORE_URL}
                  location="hero_primary"
                  secondaryEvent="hero_cta_click"
                  supportingText="Free HD starter recording · No watermarks · iPhone & iPad"
                />
              </div>

              <div className="mt-3">
                <a
                  href="#features"
                  onClick={() =>
                    trackEvent('hero_cta_click', {
                      location: 'hero_secondary',
                      label: 'See how it works',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4d0c8] underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-white md:text-sm"
                >
                  See how it works
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </a>
              </div>
            </div>

            <HeroPhoneMockup />
          </div>
        </section>

        {/* Interactive Feature Showcase */}
        <FeaturesShowcase />

        {/* Compact FAQ Accordion */}
        <section
          id="faq"
          className="mx-auto max-w-[1040px] scroll-mt-24 px-5 py-7 md:px-6 md:py-12 lg:px-10"
        >
          <h2 className="mb-4 text-2xl font-semibold tracking-[-0.04em] text-[#f5f5f3] md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>

          <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#232321] to-[#1a1a19]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const buttonId = `faq-button-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`transition-colors duration-300 ${isOpen ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'}`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggleFaq(idx, item.question)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-inset md:px-6 md:py-4"
                    >
                      <span className="text-sm font-medium leading-snug text-[#f5f5f3] md:text-base">
                        {item.question}
                      </span>
                      <Icon
                        name="chevron"
                        className={`!h-4 !w-4 shrink-0 text-[#c4c1ba] transition-transform duration-300 md:!h-5 md:!w-5 ${isOpen ? 'rotate-180 text-[#e63946]' : ''}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-sm leading-6 text-[#d5d2cb] md:px-6 md:pb-5">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final Download CTA + Transparent Plan Overview */}
        <section
          id="download"
          aria-label="Download Cameon"
          className="mx-auto max-w-[1328px] scroll-mt-24 px-5 py-6 md:px-6 md:py-10 lg:px-10"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#242422] to-[#191918] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(230,57,70,0.12),transparent_70%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[#f5f5f3] md:text-[38px] md:leading-[1.1]">
                  Your next video needs only one take.
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-[#d5d2cb] md:text-base">
                  Start with Free HD recording and zero watermarks. Optional
                  Cameon Pro plans unlock 4K 60 FPS, Dual Lens, Front/Back &amp;
                  Voice Teleprompter.
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {COMPACT_PLANS.map((plan) => (
                    <div
                      key={plan.name}
                      className={`rounded-xl border px-3 py-2 ${plan.highlight ? 'border-[#e63946]/55 bg-[#e63946]/10' : 'border-white/[0.08] bg-[#161615]/80'}`}
                    >
                      <p className="text-[11px] font-medium text-[#d4d0c8]">
                        {plan.name}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tracking-tight text-[#f5f5f3] md:text-base">
                        {plan.price}
                      </p>
                      <p className="truncate text-[10px] text-[#c4c1ba]">
                        {plan.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <AppStoreBadge
                href={APP_STORE_URL}
                location="final_cta"
                secondaryEvent="feature_cta_click"
                supportingText="Free HD starter · Cancel Pro anytime in App Store settings"
                align="right"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="mx-auto max-w-[1328px] px-5 pb-8 pt-6 md:px-6 md:py-10 lg:px-10">
        <div
          aria-hidden="true"
          className="group relative mb-6 overflow-hidden border-b border-white/[0.08] pb-4 md:mb-8 md:pb-6"
        >
          <span className="block text-[clamp(64px,18vw,220px)] font-semibold leading-[0.95] tracking-[-0.08em] text-[#a8a6a0] transition-colors duration-500 group-hover:text-[#f2efe9]">
            cameon<span className="text-[#e63946]">.</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <nav
            aria-label="Feature guides and legal navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#c8c5be] md:text-sm"
          >
            {FEATURE_LANDING_PAGES.map((guide) => (
              <Link
                key={guide.path}
                href={guide.path}
                className="transition-colors hover:text-white"
              >
                {guide.shortLabel}
              </Link>
            ))}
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

        <p className="mt-5 font-mono text-[11px] text-[#a8a6a0]">
          © {new Date().getFullYear()} CAMEON · DESIGNED TO SEE DIFFERENTLY.
        </p>
      </footer>
    </div>
  );
}
