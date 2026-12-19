'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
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
              { opacity: 0.72, transform: 'translateY(16px)' },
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
    price: '$3.99',
    unit: '/wk',
    note: '3-day free trial',
    badge: null,
    highlight: false,
  },
  {
    name: 'Monthly',
    price: '$7.99',
    unit: '/mo',
    note: 'Flexible monthly',
    badge: null,
    highlight: false,
  },
  {
    name: 'Yearly',
    price: '$24.99',
    unit: '/yr',
    note: '$2.08/mo billed yearly',
    badge: 'Save 74%',
    highlight: true,
  },
] as const;

// Top 5 most important FAQs displayed first; remaining 4 stay in rendered HTML behind toggle.
const PRIMARY_FAQ_INDICES = new Set([0, 1, 3, 5, 8]);

const HERO_LINES = ['One take.', 'Two formats'] as const;

export function CameonLanding() {
  useMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroBadgePassed, setHeroBadgePassed] = useState(false);
  const [finalCtaVisible, setFinalCtaVisible] = useState(false);

  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const finalCtaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const heroEl = heroBadgeRef.current;
    const finalEl = finalCtaRef.current;
    if (!heroEl || !finalEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setHeroBadgePassed(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        );
      },
      { threshold: 0 },
    );

    const finalObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setFinalCtaVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    heroObserver.observe(heroEl);
    finalObserver.observe(finalEl);

    return () => {
      heroObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  const showMobileStickyBar = heroBadgePassed && !finalCtaVisible;

  const primaryFaqs = FAQ_ITEMS.map((item, idx) => ({ item, idx })).filter(
    ({ idx }) => PRIMARY_FAQ_INDICES.has(idx),
  );
  const additionalFaqs = FAQ_ITEMS.map((item, idx) => ({ item, idx })).filter(
    ({ idx }) => !PRIMARY_FAQ_INDICES.has(idx),
  );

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
      className="min-h-screen overflow-x-clip bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-[var(--page-progress,0)] bg-[#e63946]"
      />

      {/* Minimal Navigation (<768px: 58px height, 20px px, 32px icon, no subtitle/dots/arrows, translucent on scroll) */}
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          isScrolled
            ? 'border-white/[0.08] bg-[#1a1a1a]/80 backdrop-blur-xl'
            : 'border-transparent bg-transparent min-[768px]:border-white/[0.07] min-[768px]:bg-[#1a1a1a]/95 min-[768px]:backdrop-blur-xl'
        }`}
      >
        <nav
          className="mx-auto flex h-[58px] max-w-[1328px] items-center justify-between px-5 min-[768px]:h-20 min-[768px]:px-6 lg:px-10"
          aria-label="Main navigation"
        >
          <Logo priority compactOnMobile />
          <div className="hidden gap-8 text-sm text-[#c8c5be] min-[768px]:flex">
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
            className="flex min-h-[34px] items-center rounded-full bg-white px-3.5 text-[12px] font-semibold text-black shadow-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] min-[768px]:min-h-11 min-[768px]:gap-2.5 min-[768px]:px-5 min-[768px]:text-sm"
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

      <main>
        {/* Hero Section: product-first centered layout on <768px, preserved desktop >=768px */}
        <section className="mobile-hero-section relative mx-auto max-w-[1328px] px-5 pb-2 pt-8 min-[768px]:px-6 min-[768px]:pb-8 min-[768px]:pt-10 lg:px-10">
          <div className="flex flex-col items-center text-center min-[768px]:grid min-[768px]:grid-cols-[1.02fr_0.98fr] min-[768px]:items-center min-[768px]:gap-8 min-[768px]:text-left">
            <div className="relative z-10 flex flex-col items-center min-[768px]:items-start">
              {/* Eyebrow desktop only */}
              <p className="mb-5 hidden items-center gap-2 text-xs font-medium tracking-[0.02em] text-[#dad7d0] min-[768px]:flex">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.5s_ease-in-out_infinite]"
                />
                Dual Camera for iPhone &amp; iPad
              </p>

              <h1 className="text-[clamp(44px,12vw,54px)] font-bold leading-[1.02] tracking-[-0.045em] text-[#f5f5f3] min-[768px]:text-[clamp(52px,6.2vw,80px)] min-[768px]:font-semibold min-[768px]:leading-[1.03] min-[768px]:tracking-[-0.065em]">
                {HERO_LINES.map((line, i) => (
                  <span
                    key={line}
                    className={`block overflow-hidden pb-0.5 ${i === 1 ? 'text-[#c2beb6]' : ''}`}
                  >
                    <span
                      className="block motion-safe:animate-[type-enter_0.9s_cubic-bezier(.16,1,.3,1)_both]"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      {line}
                      {i === 0 ? ' ' : ''}
                      {i === 1 && (
                        <>
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-[10px] w-[10px] rounded-full bg-[#e63946] align-baseline min-[768px]:h-4 min-[768px]:w-4"
                          />
                          <span className="sr-only">.</span>
                        </>
                      )}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Mobile concise 2-line description */}
              <p className="mt-[14px] max-w-[310px] text-[16px] leading-[1.38] text-[#d8d5ce] min-[768px]:hidden">
                Record vertical and horizontal videos at the same time.
              </p>

              {/* Desktop description preserved */}
              <p className="mt-5 hidden max-w-[460px] text-[17px] leading-7 text-[#d5d2cb] min-[768px]:block">
                Record vertical and horizontal videos at the same time. Capture
                your reaction, follow your script and shoot in 4K with Cameon.
              </p>

              <div
                ref={heroBadgeRef}
                className="mt-5 flex flex-col items-center min-[768px]:mt-7 min-[768px]:items-start"
              >
                <AppStoreBadge
                  href={APP_STORE_URL}
                  location="hero_primary"
                  secondaryEvent="hero_cta_click"
                  compactOnMobile
                  align="center-mobile"
                  mobileSupportingItems={[
                    { icon: 'hd', label: 'Free to start' },
                    { icon: 'shield', label: 'No watermark' },
                  ]}
                  supportingItems={[
                    { icon: 'hd', label: 'Free HD starter' },
                    { icon: 'shield', label: 'No watermarks' },
                    { icon: 'devices', label: 'iPhone & iPad' },
                  ]}
                />
              </div>

              {/* Desktop secondary CTA preserved */}
              <div className="mt-3 hidden min-[768px]:block">
                <a
                  href="#features"
                  onClick={() =>
                    trackEvent('hero_cta_click', {
                      location: 'hero_secondary',
                      label: 'See how it works',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d0c8] underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-white"
                >
                  See how it works
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </a>
              </div>
            </div>

            <div className="mobile-hero-phone-wrap mt-6 w-full min-[768px]:mt-0">
              <HeroPhoneMockup />
            </div>
          </div>
        </section>

        {/* Interactive Feature Showcase (mobile 88vw carousel, desktop 60/40 bento) */}
        <FeaturesShowcase />

        {/* Compact FAQ Accordion */}
        <section
          id="faq"
          className="mx-auto max-w-[1040px] scroll-mt-20 px-5 py-6 min-[768px]:scroll-mt-24 min-[768px]:px-6 min-[768px]:py-12 lg:px-10"
        >
          <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.035em] text-[#f5f5f3] min-[768px]:mb-6 min-[768px]:text-[36px] min-[768px]:tracking-[-0.04em]">
            Frequently asked questions
          </h2>

          <div className="overflow-hidden rounded-[20px] border border-white/[0.09] bg-gradient-to-b from-[#232321] to-[#1a1a19]">
            <div className="divide-y divide-white/[0.07]">
              {primaryFaqs.map(({ item, idx }) => {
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
                        className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-inset min-[768px]:px-6 min-[768px]:py-4"
                      >
                        <span className="text-sm font-medium leading-snug text-[#f5f5f3] min-[768px]:text-base">
                          {item.question}
                        </span>
                        <Icon
                          name="chevron"
                          className={`!h-4 !w-4 shrink-0 text-[#c4c1ba] transition-transform duration-300 min-[768px]:!h-5 min-[768px]:!w-5 ${isOpen ? 'rotate-180 text-[#e63946]' : ''}`}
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
                        <p className="px-4 pb-3.5 text-sm leading-6 text-[#d8d5ce] min-[768px]:px-6 min-[768px]:pb-5">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              id="faq-more-items"
              aria-hidden={!showAllFaqs}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${showAllFaqs ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  {additionalFaqs.map(({ item, idx }) => {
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
                            tabIndex={showAllFaqs ? 0 : -1}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => handleToggleFaq(idx, item.question)}
                            className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-inset min-[768px]:px-6 min-[768px]:py-4"
                          >
                            <span className="text-sm font-medium leading-snug text-[#f5f5f3] min-[768px]:text-base">
                              {item.question}
                            </span>
                            <Icon
                              name="chevron"
                              className={`!h-4 !w-4 shrink-0 text-[#c4c1ba] transition-transform duration-300 min-[768px]:!h-5 min-[768px]:!w-5 ${isOpen ? 'rotate-180 text-[#e63946]' : ''}`}
                            />
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          aria-hidden={!isOpen || !showAllFaqs}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                        >
                          <div className="overflow-hidden">
                            <p className="px-4 pb-3.5 text-sm leading-6 text-[#d8d5ce] min-[768px]:px-6 min-[768px]:pb-5">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.07] bg-white/[0.015] px-4 py-2 min-[768px]:px-6 min-[768px]:py-2.5">
              <button
                type="button"
                aria-expanded={showAllFaqs}
                aria-controls="faq-more-items"
                onClick={() => setShowAllFaqs((v) => !v)}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-xs font-medium text-[#d8d5ce] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] min-[768px]:text-sm"
              >
                <span>
                  {showAllFaqs
                    ? 'Show fewer questions'
                    : `View all questions (${FAQ_ITEMS.length})`}
                </span>
                <Icon
                  name="chevron"
                  className={`!h-4 !w-4 text-[#e63946] transition-transform duration-300 ${showAllFaqs ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Final Download CTA + Transparent Plan Overview */}
        <section
          id="download"
          ref={finalCtaRef}
          aria-label="Download Cameon"
          className="mx-auto max-w-[1328px] scroll-mt-20 px-5 py-6 min-[768px]:scroll-mt-24 min-[768px]:px-6 min-[768px]:py-10 lg:px-10"
        >
          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.1] bg-gradient-to-b from-[#242422] to-[#191918] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] min-[768px]:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(230,57,70,0.1),transparent_70%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 min-[768px]:flex-row min-[768px]:items-center">
              <div className="w-full max-w-2xl">
                <h2 className="text-[22px] font-semibold tracking-[-0.035em] text-[#f5f5f3] min-[768px]:text-[38px] min-[768px]:leading-[1.1] min-[768px]:tracking-[-0.04em]">
                  Your next video needs only one take.
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#d5d2cb] min-[768px]:mt-2.5 min-[768px]:text-base">
                  Start with Free HD recording and zero watermarks. Optional
                  Cameon Pro unlocks 4K 60 FPS, Dual Lens, Front/Back &amp; Voice
                  Teleprompter.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-4 min-[768px]:mt-5">
                  {COMPACT_PLANS.map((plan) => (
                    <div
                      key={plan.name}
                      className={`flex items-center justify-between rounded-[14px] border px-4 py-3 sm:flex-col sm:items-start sm:justify-start sm:px-4 sm:py-4 ${
                        plan.highlight
                          ? 'border-[#e63946]/60 bg-[#e63946]/[0.09]'
                          : 'border-white/[0.09] bg-[#161615]/85'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-medium text-[#e4e1d9]">
                            {plan.name}
                          </p>
                          {plan.badge && (
                            <span className="inline-flex rounded-full bg-[#e63946]/25 px-2 py-0.5 text-[11px] font-semibold leading-none text-[#ffadb3]">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#c8c5be]">
                          {plan.note}
                        </p>
                      </div>
                      <p className="text-xl font-semibold leading-none tracking-[-0.03em] text-white sm:mt-2.5 sm:text-[22px]">
                        {plan.price}
                        <span className="ml-0.5 text-xs font-medium text-[#c8c5be]">
                          {plan.unit}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <AppStoreBadge
                href={APP_STORE_URL}
                location="final_cta"
                secondaryEvent="feature_cta_click"
                supportingItems={[
                  { icon: 'hd', label: 'Free HD starter' },
                  { icon: 'check', label: 'Cancel anytime' },
                ]}
                align="right"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="mx-auto max-w-[1328px] px-5 pb-[calc(28px+env(safe-area-inset-bottom))] pt-5 min-[768px]:px-6 min-[768px]:py-10 lg:px-10">
        <div
          aria-hidden="true"
          className="group relative mb-5 overflow-hidden border-b border-white/[0.08] pb-3 min-[768px]:mb-8 min-[768px]:pb-6"
        >
          <span className="block text-[clamp(56px,17vw,220px)] font-semibold leading-[0.95] tracking-[-0.08em] text-[#a8a6a0] transition-colors duration-500 group-hover:text-[#f2efe9]">
            cameon<span className="text-[#e63946]">.</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <nav
            aria-label="Feature guides and legal navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#c8c5be] min-[768px]:text-sm"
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

        <p className="mt-4 font-mono text-[11px] text-[#a8a6a0] min-[768px]:mt-5">
          © {new Date().getFullYear()} CAMEON · DESIGNED TO SEE DIFFERENTLY.
        </p>
      </footer>

      {/* Scroll-aware compact sticky mobile download bar (<768px only) */}
      <div
        aria-hidden={!showMobileStickyBar}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.1] bg-[#161615]/88 px-5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-all duration-300 ease-out min-[768px]:hidden ${
          showMobileStickyBar
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-full opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-md object-cover"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-[#f5f5f3]">
                Cameon
              </p>
              <p className="truncate text-[11px] leading-tight text-[#c8c5be]">
                Free to start · No watermark
              </p>
            </div>
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location="mobile_sticky_bar"
            className="inline-flex min-h-9 shrink-0 items-center rounded-full bg-white px-4 text-[12px] font-semibold text-black shadow-sm transition-transform duration-200 active:scale-95"
          >
            Get App
          </TrackedAppStoreLink>
        </div>
      </div>
    </div>
  );
}
