'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { Logo } from './Logo';
import { HeroPhoneMockup } from './HeroPhoneMockup';
import { FeaturesShowcase } from './FeaturesShowcase';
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || reduced.matches) return;
          entry.target.animate(
            [{ transform: 'translateY(28px)' }, { transform: 'translateY(0)' }],
            { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' },
          );
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll('article, main section h2, [data-reveal]')
      .forEach((el) => observer.observe(el));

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

const micro = 'font-mono text-xs uppercase tracking-[0.13em]';
const button =
  'min-h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] cursor-pointer';

const HERO_LINES = ['One take.', 'Two formats'] as const;

const PLANS = [
  {
    name: 'Weekly',
    price: '$3.99',
    period: 'per week',
    badge: '3 Days free',
    badgeTone: 'green',
    subnote: '3-day free trial, then $3.99/week.',
    cta: 'Try free & subscribe',
    featured: false,
  },
  {
    name: 'Monthly',
    price: '$7.99',
    period: 'per month',
    badge: null,
    badgeTone: null,
    subnote: 'Flexible month-to-month access.',
    cta: 'Subscribe Monthly',
    featured: false,
  },
  {
    name: 'Yearly',
    price: '$24.99',
    period: '$2.08/month, billed yearly',
    badge: 'Save 74%',
    badgeTone: 'red',
    subnote: 'Save 74% compared to 12 months of Monthly.',
    cta: 'Try free & subscribe',
    featured: true,
  },
] as const;

const SHARED_PRO_FEATURES = [
  'Portrait & landscape in one take',
  'Voice-synced teleprompter',
  'Dual Lens, 4K 60fps & manual controls',
  'No watermarks · iPhone & iPad',
] as const;

const TRUST_ITEMS = [
  {
    label: '4K / 60 FPS',
    icon: 'M4 6h16v12H4V6Zm4 4h2v4M14 10h2v4h-2v-4Z',
  },
  {
    label: 'Dual Capture',
    icon: 'M4 5h9v14H4V5Zm7 4h9v9h-9V9Z',
  },
  {
    label: 'No Watermarks',
    icon: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-3.5 9 2.5 2.5 4.5-5',
  },
  {
    label: 'Voice Teleprompter',
    icon: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 1 1-6 0V6a3 3 0 0 1 3-3Zm-6 8a6 6 0 0 0 12 0M12 17v4m-3 0h6',
  },
] as const;

export function CameonLanding() {
  useMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Main navigation"
        >
          <Logo priority />
          <div className="hidden gap-9 text-sm text-[#bcbab4] md:flex">
            {['Features', 'Pricing', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`${button} group relative flex items-center hover:text-white`}
              >
                {item}
                <span className="absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-[#e63946] transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </a>
            ))}
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location="header_nav"
            className={`${button} flex items-center gap-3 rounded-full bg-[#f2efe9] px-5 text-sm font-semibold text-[#1a1a1a] hover:bg-white`}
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

      <main>
        <section className="relative mx-auto max-w-[1328px] px-6 pb-10 pt-10 lg:px-10 lg:pb-12 lg:pt-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-8">
            <div className="relative z-10">
              <div className={`${micro} mb-6 flex items-center gap-2.5 text-[#c6c3bd]`}>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.5s_ease-in-out_infinite]"
                />
                Dual Camera for iPhone &amp; iPad
              </div>
              <h1 className="text-[clamp(48px,5.6vw,82px)] font-semibold leading-[1.03] tracking-[-0.07em]">
                {HERO_LINES.map((line, i) => (
                  <span
                    key={line}
                    className={`block overflow-hidden pb-1 ${i === 1 ? 'text-[#b5b2ac]' : ''}`}
                  >
                    <span
                      className="block motion-safe:animate-[type-enter_1.1s_cubic-bezier(.16,1,.3,1)_both]"
                      style={{ animationDelay: `${i * 110}ms` }}
                    >
                      {line}
                      {i === 0 ? ' ' : ''}
                      {i === 1 && (
                        <>
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-3 w-3 rounded-full bg-[#e63946] align-baseline md:h-4 md:w-4"
                          />
                          <span className="sr-only">.</span>
                        </>
                      )}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-[470px] text-[17px] leading-7 text-[#c8c5be]">
                Record vertical and horizontal videos at the same time. Capture
                your reaction, follow your script and shoot in 4K with Cameon.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <StoreButton
                  href={APP_STORE_URL}
                  location="hero_primary"
                  secondaryEvent="hero_cta_click"
                  large
                />
                <a
                  href="#features"
                  onClick={() =>
                    trackEvent('hero_cta_click', {
                      location: 'hero_secondary',
                      label: 'See how it works',
                    })
                  }
                  className={`${button} inline-flex h-[62px] items-center gap-2.5 rounded-[11px] border border-[#3d3d39] bg-[#222220] px-5 text-sm font-medium text-[#f2efe9] hover:border-[#6e6a61] hover:bg-[#2a2a27]`}
                >
                  <span>See how it works</span>
                  <Icon name="arrow" className="!h-4 !w-4 text-[#e63946]" />
                </a>
              </div>
              <p className="mt-3.5 flex items-center gap-2 text-xs font-medium tracking-[0.02em] text-[#c8c5be]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
                />
                Free HD starter recording · No watermarks · iPhone &amp; iPad.
              </p>
            </div>

            <HeroPhoneMockup />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 border-y border-[#2d2d2b] py-4 sm:grid-cols-4">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.11em] text-[#d4d0c8]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-[#e63946]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={item.icon} />
                </svg>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-label="One moment. Every perspective."
          className="relative mb-12 overflow-hidden py-8 md:py-11"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#494640_0.6px,transparent_0.6px)] bg-[length:12px_12px] [mask-image:linear-gradient(to_right,transparent,black,transparent)]"
          />
          <div
            data-reveal
            className="relative mx-auto flex max-w-[1328px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 text-center text-[clamp(35px,6vw,86px)] font-medium leading-tight tracking-[-0.065em]"
          >
            <span>One moment.</span>
            <span className="text-[#a8a6a0]">Every perspective.</span>
          </div>
          <p className={`${micro} relative mt-4 text-center text-[#a8a6a0]`}>
            STAY IN THE MOMENT. NOT IN THE SETTINGS.
          </p>
        </section>

        <FeaturesShowcase />

        <section
          aria-label="Start creating with Cameon"
          className="mx-auto max-w-[1328px] px-6 pb-8 pt-2 lg:px-10"
        >
          <div className="flex flex-col items-start justify-between gap-7 rounded-2xl border border-[#3a3936] bg-[#232323] p-7 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.05em] text-[#f2efe9] md:text-[38px]">
                Your next video needs only one take.
              </h2>
              <p className="mt-2.5 text-base text-[#c8c5be]">
                Start creating on iPhone and iPad with Cameon for free.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end">
              <StoreButton
                href={APP_STORE_URL}
                location="post_features_cta"
                secondaryEvent="feature_cta_click"
                large
              />
              <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.11em] text-[#c8c5be]">
                Free HD starter recording · No watermarks
              </p>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="mx-auto max-w-[1150px] scroll-mt-28 px-6 py-16 lg:px-10"
        >
          <div className="mb-10 text-center">
            <p className={`${micro} mb-3 text-[#a8a6a0]`}>
              02 / TRY FREE. CREATE MORE.
            </p>
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.05em] md:text-[42px]">
              Try free. Create more.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#c8c5be]">
              Start with <span className="font-semibold text-white">Free HD starter recording</span> and zero watermarks. Upgrade anytime with Cameon Pro for 4K 60 FPS, Dual Lens, Front/Back &amp; Voice Teleprompter.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`group relative flex min-w-0 flex-col rounded-2xl border bg-[#232323] p-6 transition-[background-color,border-color,box-shadow] duration-500 hover:bg-[#292927] hover:shadow-[0_20px_55px_#0003] ${plan.featured ? 'border-[#e63946]/80 hover:shadow-[0_16px_60px_#e6394612]' : 'border-[#373735] hover:border-[#777268]'}`}
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-medium">{plan.name}</h3>
                  {plan.badge && (
                    <span
                      className={`${micro} flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                        plan.badgeTone === 'green'
                          ? 'bg-[#2a9d62]/15 text-[#7be0ab]'
                          : 'bg-[#e63946]/15 text-[#ff8790]'
                      }`}
                    >
                      {plan.featured && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
                        />
                      )}
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-4xl font-medium tracking-[-0.06em]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[#c8c5be]">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#a8a6a0]">
                  {plan.subnote}
                </p>
                <TrackedAppStoreLink
                  href={APP_STORE_URL}
                  location={`pricing_${plan.name.toLowerCase()}`}
                  className={`${button} mt-6 flex w-full items-center justify-center gap-3 rounded-full border px-4 py-2 text-sm font-semibold ${plan.featured ? 'border-[#f2efe9] bg-[#f2efe9] text-[#1a1a1a] hover:bg-white' : 'border-[#4b4b47] hover:bg-[#30302e]'}`}
                >
                  {plan.cta}
                  <Icon name="arrow" className="!h-4 !w-4" />
                </TrackedAppStoreLink>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-[#32322f] bg-[#1e1e1d] px-5 py-4 text-sm text-[#c8c5be]">
            <span className={`${micro} text-[#a8a6a0]`}>ALL PRO PLANS INCLUDE:</span>
            {SHARED_PRO_FEATURES.map((feature) => (
              <span key={feature} className="flex items-center gap-2">
                <Icon name="check" className="!h-4 !w-4 text-[#e63946]" />
                {feature}
              </span>
            ))}
          </div>

          <p className="mt-5 text-center font-mono text-xs text-[#a8a6a0]">
            3 DAYS FREE ON WEEKLY, THEN $3.99 / WEEK · CANCEL ANYTIME IN APP STORE SETTINGS
          </p>
        </section>

        <section
          id="faq"
          className="mx-auto max-w-[1150px] scroll-mt-28 px-6 py-14 lg:px-10"
        >
          <div className="mb-10">
            <p className={`${micro} mb-4 text-[#a8a6a0]`}>
              03 / FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.05em] md:text-[40px]">
              Built for creators who film everywhere.
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const buttonId = `faq-button-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  data-reveal
                  className={`rounded-2xl border transition-colors duration-300 ${isOpen ? 'border-[#55534d] bg-[#262624]' : 'border-[#363634] bg-[#232323] hover:border-[#4b4b47]'}`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggleFaq(idx, item.question)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className={`${micro} shrink-0 text-[#e63946]`}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base font-medium tracking-[-0.02em] text-[#f2efe9]">
                          {item.question}
                        </span>
                      </span>
                      <Icon
                        name="chevron"
                        className={`!h-5 !w-5 shrink-0 text-[#a8a6a0] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#e63946]' : ''}`}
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
                      <p className="px-6 pb-6 pl-14 text-sm leading-6 text-[#c4c1ba]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1328px] px-6 pb-24 pt-9 md:pb-9 lg:px-10">
        <div
          aria-hidden="true"
          className="group relative mb-10 overflow-hidden border-b border-[#333] pb-8"
        >
          <span className="block text-[clamp(80px,20vw,275px)] font-semibold leading-[0.95] tracking-[-0.085em] text-[#a8a6a0] transition-colors duration-700 group-hover:text-[#f2efe9]">
            cameon<span className="text-[#e63946]">.</span>
          </span>
          <span
            className={`${micro} absolute bottom-10 right-0 hidden text-[#a8a6a0] md:block`}
          >
            DESIGNED TO
            <br />
            SEE DIFFERENTLY. ↗
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <Logo />
          <p className={`${micro} text-[#a8a6a0]`}>
            FILM ONCE. POST EVERYWHERE.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2c2c2a] pt-6">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#a8a6a0]">
            Recording Guides
          </p>
          <nav aria-label="Feature guides" className="flex flex-wrap gap-6 text-sm text-[#c8c5be]">
            {FEATURE_LANDING_PAGES.map((guide) => (
              <Link
                key={guide.path}
                href={guide.path}
                className={`${button} flex items-center hover:text-white`}
              >
                {guide.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#a8a6a0]">
          <span>
            © {new Date().getFullYear()} CAMEON. MADE FOR YOUR POINT OF VIEW.
          </span>
          <div className="flex flex-wrap gap-6 font-sans text-sm text-[#c2beb6]">
            <Link
              className={`${button} flex items-center hover:text-white`}
              href="/support"
            >
              Support
            </Link>
            <Link
              className={`${button} flex items-center hover:text-white`}
              href="/privacy"
            >
              Privacy Policy
            </Link>
            <Link
              className={`${button} flex items-center hover:text-white`}
              href="/terms"
            >
              Terms of Use
            </Link>
            <a
              className={`${button} flex items-center hover:text-white`}
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
            <a
              className={`${button} flex items-center hover:text-white`}
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
            >
              TikTok ↗
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky mobile App Store CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#333] bg-[#161615]/95 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-[#f2efe9]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
              />
              Cameon
            </p>
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#bcbab4]">
              Free to start · No watermarks
            </p>
          </div>
          <TrackedAppStoreLink
            href={APP_STORE_URL}
            location="mobile_sticky_cta"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-[#f2efe9] px-4 text-xs font-semibold text-[#1a1a1a] shadow-lg active:scale-95"
          >
            Download on App Store
            <Icon name="arrow" className="!h-3.5 !w-3.5" />
          </TrackedAppStoreLink>
        </div>
      </div>
    </div>
  );
}

function StoreButton({
  href,
  location,
  secondaryEvent,
  large = false,
}: {
  href: string;
  location: string;
  secondaryEvent?: 'hero_cta_click' | 'feature_cta_click';
  large?: boolean;
}) {
  return (
    <TrackedAppStoreLink
      href={href}
      location={location}
      eventName="app_store_click"
      secondaryEvent={secondaryEvent}
      ariaLabel="Download Cameon on the App Store"
      className={`${button} inline-flex items-center justify-center rounded-[11px] border border-[#a6a6a6]/80 bg-black text-white shadow-[0_12px_32px_rgba(0,0,0,0.48)] hover:border-white hover:bg-[#0d0d0d] ${large ? 'h-[62px] min-w-[208px] gap-3 px-5' : 'h-[52px] min-w-[168px] gap-2.5 px-4'}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`${large ? 'h-8 w-8' : 'h-7 w-7'} shrink-0 fill-current`}
        aria-hidden="true"
      >
        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
      </svg>
      <span className="flex flex-col text-left">
        <span
          className={`${large ? 'text-[11px]' : 'text-[10px]'} font-medium leading-none tracking-[0.02em] text-white/90`}
        >
          Download on the
        </span>
        <span
          className={`${large ? 'text-[21px]' : 'text-[18px]'} mt-0.5 font-semibold leading-[1.1] tracking-[-0.02em] text-white`}
        >
          App Store
        </span>
      </span>
    </TrackedAppStoreLink>
  );
}
