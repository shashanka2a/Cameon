'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Scene } from './Scene';
import { TrackedLink } from './TrackedLinks';
import { Icon } from './Icons';

type FeedLayout = 'Split' | 'PiP' | 'Diagonal';
type GlowTone = 'sunset' | 'alpine' | 'amber' | 'graphite';

const GLOW_STYLES: Record<GlowTone, string> = {
  sunset:
    'bg-[radial-gradient(circle_at_60%_48%,rgba(234,122,61,0.09),rgba(230,57,70,0.025)_48%,transparent_72%)]',
  alpine:
    'bg-[radial-gradient(circle_at_62%_48%,rgba(86,141,189,0.09),rgba(56,112,158,0.025)_48%,transparent_72%)]',
  amber:
    'bg-[radial-gradient(circle_at_62%_46%,rgba(222,158,76,0.09),rgba(176,108,42,0.025)_48%,transparent_72%)]',
  graphite:
    'bg-[radial-gradient(circle_at_60%_48%,rgba(176,174,168,0.065),rgba(120,120,116,0.02)_50%,transparent_72%)]',
};

const MOBILE_GRADIENTS: Record<GlowTone, string> = {
  sunset: 'bg-gradient-to-b from-[#2b201c] via-[#1f1d1b] to-[#191918]',
  alpine: 'bg-gradient-to-b from-[#1d242b] via-[#1b1e21] to-[#191918]',
  amber: 'bg-gradient-to-b from-[#2a231b] via-[#1f1d1a] to-[#191918]',
  graphite: 'bg-gradient-to-b from-[#252524] via-[#1e1e1d] to-[#191918]',
};

const MOBILE_DOT_LABELS = [
  'Dual Format',
  'Front & Back',
  'Voice Teleprompter',
  'Private Library',
] as const;

const LIBRARY_TAKES = [
  {
    id: 'Take 001',
    badge: 'Dual',
    duration: '0:58',
    meta: '4K · 60',
    kind: 'pip',
  },
  {
    id: 'Take 002',
    badge: 'F/B',
    duration: '1:24',
    meta: '4K · 60',
    kind: 'split',
  },
  {
    id: 'Take 003',
    badge: 'Single',
    duration: '2:36',
    meta: '4K · 30',
    kind: 'single',
  },
  {
    id: 'Take 004',
    badge: 'Dual',
    duration: '1:10',
    meta: '4K · 24',
    kind: 'pip-warm',
  },
] as const;

const PROMPTER_LINES = [
  {
    before: 'Reviewing the camera app — simple, fast, and',
    highlight: 'built for creators.',
  },
  {
    before: 'Film 9:16 and 16:9 together in one take —',
    highlight: 'ready everywhere.',
  },
  {
    before: 'Keep eyes on the lens while text paces —',
    highlight: 'on-device sync.',
  },
] as const;

const headingClass =
  'text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#f5f5f3] xl:text-[21px]';
const descClass =
  'mt-1.5 text-[14px] leading-[1.48] text-[#d8d5ce] min-[768px]:mt-2.5 min-[768px]:leading-[1.55]';
const guideLinkClass =
  'mt-2.5 inline-flex min-h-8 items-center gap-1.5 text-[13px] font-medium text-[#f2efe9] underline decoration-[#e63946]/70 underline-offset-4 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] min-[768px]:mt-3.5';

const desktopPreviewClass =
  'relative mx-auto hidden shrink-0 flex-col justify-between overflow-hidden rounded-[18px] border border-white/[0.12] shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-transform duration-[350ms] ease-out group-hover:scale-[1.025] motion-reduce:transform-none min-[768px]:flex';

export function FeaturesShowcase() {
  const [portraitPrimary, setPortraitPrimary] = useState(true);
  const [dualAutoLoop, setDualAutoLoop] = useState(true);

  const [feedLayout, setFeedLayout] = useState<FeedLayout>('Split');
  const [feedSwapped, setFeedSwapped] = useState(false);
  const [feedAutoLoop, setFeedAutoLoop] = useState(true);

  const [safeZones, setSafeZones] = useState(true);
  const [prompterCue, setPrompterCue] = useState(0);

  const [activeTakeIdx, setActiveTakeIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      if (dualAutoLoop) {
        setPortraitPrimary((v) => !v);
      }
      if (feedAutoLoop) {
        setFeedLayout((prev) =>
          prev === 'Split' ? 'PiP' : prev === 'PiP' ? 'Diagonal' : 'Split',
        );
      }
      setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length);
      setActiveTakeIdx((v) => (v + 1) % LIBRARY_TAKES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [dualAutoLoop, feedAutoLoop]);

  const handleGoToSlide = (index: number) => {
    setActiveSlide(index);
    cardRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest',
    });
  };

  const handleScrollerScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    let closestIdx = 0;
    let minDistance = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const dist = Math.abs(el.scrollLeft - (card.offsetLeft - 16));
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  return (
    <section
      id="features"
      aria-label="Cameon features"
      className="mx-auto max-w-[1328px] scroll-mt-20 pb-6 pt-8 min-[768px]:scroll-mt-24 min-[768px]:px-6 min-[768px]:pb-10 min-[768px]:pt-3 lg:px-10"
    >
      {/* Mobile-only section heading */}
      <h2 className="mb-3.5 px-5 text-[26px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#f5f5f3] min-[768px]:hidden">
        Made for creators.
      </h2>

      {/* Mobile: 88vw horizontal snap carousel. Desktop: asymmetric 60/40 and 40/60 bento grid */}
      <div
        ref={scrollerRef}
        onScroll={handleScrollerScroll}
        className="flex snap-x snap-mandatory scroll-pl-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[768px]:grid min-[768px]:grid-cols-2 min-[768px]:gap-4 min-[768px]:overflow-visible min-[768px]:px-0 min-[768px]:pb-0 xl:grid-cols-5"
      >
        {/* Card 01: Dual Format */}
        <div
          ref={(el) => {
            cardRefs.current[0] = el;
          }}
          className="w-[88vw] max-w-[390px] shrink-0 snap-start min-[768px]:w-auto min-[768px]:max-w-none xl:col-span-3"
        >
          <BentoCard glow="sunset" featured>
            <div className="flex h-full flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:gap-7">
              {/* Mobile crisp authentic screenshot — no nested box */}
              <div className="flex justify-center min-[768px]:hidden">
                <Image
                  src="/images/cameon-dual-format-recording.webp"
                  alt="Cameon Dual Lens viewfinder capturing 9:16 vertical and 16:9 horizontal videos simultaneously"
                  width={720}
                  height={1377}
                  loading="lazy"
                  sizes="190px"
                  className="h-[254px] w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                />
              </div>

              <div className="w-full min-w-0 min-[768px]:order-1 min-[768px]:flex-1">
                <h2 className={headingClass}>
                  <span className="min-[768px]:hidden">Dual Format</span>
                  <span className="hidden min-[768px]:inline">
                    Record Portrait and Landscape at Once
                  </span>
                </h2>
                <p className={`${descClass} line-clamp-2 min-[768px]:hidden`}>
                  Shoot 9:16 vertical and 16:9 horizontal together in one take.
                </p>
                <p className={`${descClass} hidden min-[768px]:block`}>
                  Capture 9:16 vertical and 16:9 horizontal video in a single
                  take for Reels, TikTok, Shorts and YouTube.
                </p>
                <TrackedLink
                  href="/record-vertical-and-horizontal-video"
                  eventName="feature_cta_click"
                  location="bento_dual_format"
                  feature="dual-format"
                  className={guideLinkClass}
                >
                  <span className="min-[768px]:hidden">Learn more</span>
                  <span className="hidden min-[768px]:inline">
                    Dual-format guide
                  </span>
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              {/* Desktop interactive preview preserved */}
              <div
                className={`${desktopPreviewClass} h-[288px] w-[216px] bg-[#0e0f0e] min-[768px]:order-2 xl:h-[296px] xl:w-[222px]`}
              >
                <Scene
                  sizes="222px"
                  className="brightness-[0.88] saturate-[0.95] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
                >
                  <div className="border-b border-r border-white/15" />
                  <div className="border-b border-r border-white/15" />
                  <div className="border-b border-white/15" />
                  <div className="border-b border-r border-white/15" />
                  <div className="border-b border-r border-white/15" />
                  <div className="border-b border-white/15" />
                  <div className="border-r border-white/15" />
                  <div className="border-r border-white/15" />
                  <div />
                </div>

                <div className="relative z-10 flex items-center justify-between px-2.5 pt-2.5">
                  <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[8px] text-white backdrop-blur-md">
                    4K 60
                  </span>
                  <span className="flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[8px] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                    0:00
                  </span>
                </div>

                <div className="relative z-10 mr-2.5 flex flex-col items-end gap-1">
                  <button
                    type="button"
                    aria-label="Preview 9:16 vertical format"
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary(true);
                    }}
                    className={`relative h-[72px] w-[44px] cursor-pointer overflow-hidden rounded-lg border-[1.5px] shadow-xl transition-all duration-300 ${portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                  >
                    <Scene sizes="50px" className="brightness-95" decorative />
                    <span className="absolute inset-x-0.5 bottom-0.5 rounded bg-black/75 py-[1px] text-center font-mono text-[7px] text-white">
                      9:16
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-label="Swap portrait and landscape highlight"
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary((v) => !v);
                    }}
                    className={`mr-3 flex h-4 w-4 cursor-pointer items-center justify-center rounded-full bg-black/70 text-[9px] text-white transition-transform duration-300 ${portraitPrimary ? 'rotate-0' : 'rotate-180'}`}
                  >
                    ⇄
                  </button>

                  <button
                    type="button"
                    aria-label="Preview 16:9 horizontal format"
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary(false);
                    }}
                    className={`relative h-[42px] w-[74px] cursor-pointer overflow-hidden rounded-lg border-[1.5px] shadow-xl transition-all duration-300 ${!portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                  >
                    <Scene sizes="80px" className="brightness-95" decorative />
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 rounded bg-black/75 px-1 py-[1px] font-mono text-[7px] text-white">
                      16:9
                    </span>
                  </button>
                </div>

                <div className="relative z-10 bg-black/55 px-2.5 pb-2 pt-1.5 backdrop-blur-md">
                  <div className="mb-1 flex items-center justify-center gap-3.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[7px] text-white">
                      1×
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white">
                      <span className="h-5 w-5 rounded-full bg-[#e63946]" />
                    </span>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white/75">
                      <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                  </div>
                  <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716]/90 p-0.5">
                    <span className="rounded-full bg-[#f2efe9] px-1.5 py-[1px] text-[7px] font-semibold text-[#1a1a1a]">
                      Dual
                    </span>
                    <span className="px-1.5 py-[1px] text-[7px] text-[#bcbab4]">
                      Single
                    </span>
                    <span className="px-1.5 py-[1px] text-[7px] text-[#bcbab4]">
                      F/B
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 02: Front & Back */}
        <div
          ref={(el) => {
            cardRefs.current[1] = el;
          }}
          className="w-[88vw] max-w-[390px] shrink-0 snap-start min-[768px]:w-auto min-[768px]:max-w-none xl:col-span-2"
        >
          <BentoCard glow="alpine">
            <div className="flex h-full flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:gap-5">
              {/* Mobile crisp authentic screenshot */}
              <div className="flex justify-center min-[768px]:hidden">
                <Image
                  src="/images/cameon-front-back-camera.webp"
                  alt="Cameon Front and Back dual camera recording mode showing Picture-in-Picture layout and swap control"
                  width={720}
                  height={997}
                  loading="lazy"
                  sizes="220px"
                  className="h-[254px] w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                />
              </div>

              <div className="w-full min-w-0 min-[768px]:order-1 min-[768px]:flex-1">
                <h2 className={headingClass}>
                  <span className="min-[768px]:hidden">Front &amp; Back</span>
                  <span className="hidden min-[768px]:inline">
                    Record Front and Back Cameras Together
                  </span>
                </h2>
                <p className={`${descClass} line-clamp-2 min-[768px]:hidden`}>
                  Capture both cameras live with PiP, split or diagonal views.
                </p>
                <p className={`${descClass} hidden min-[768px]:block`}>
                  Capture your reaction and the scene together with PiP, split
                  screen or diagonal layouts and live swap.
                </p>
                <TrackedLink
                  href="/dual-camera-iphone"
                  eventName="feature_cta_click"
                  location="bento_front_back"
                  feature="dual-camera"
                  className={guideLinkClass}
                >
                  <span className="min-[768px]:hidden">Learn more</span>
                  <span className="hidden min-[768px]:inline">
                    Front &amp; back guide
                  </span>
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              {/* Desktop interactive preview preserved */}
              <div
                className={`${desktopPreviewClass} h-[268px] w-[201px] bg-[#0e0f0e] min-[768px]:order-2 xl:h-[272px] xl:w-[204px]`}
              >
                <div className="relative z-20 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-2.5 pb-1.5 pt-2.5">
                  <span className="rounded-full border border-white/15 bg-black/55 px-1.5 py-0.5 font-mono text-[7px] text-white backdrop-blur-md">
                    MULTI-CAM
                  </span>
                  <button
                    type="button"
                    aria-label="Swap front and back camera feeds"
                    onClick={() => {
                      setFeedAutoLoop(false);
                      setFeedSwapped((v) => !v);
                    }}
                    className="cursor-pointer rounded-full border border-white/15 bg-black/55 px-1.5 py-0.5 font-mono text-[7px] text-[#f2efe9] backdrop-blur-md hover:bg-black/80"
                  >
                    SWAP ↻
                  </button>
                </div>

                <div className="relative flex-1 overflow-hidden">
                  {feedLayout === 'Split' && (
                    <div className="grid h-full grid-cols-2">
                      <div className="relative overflow-hidden border-r border-white/35">
                        {feedSwapped ? (
                          <Scene
                            sizes="110px"
                            className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                            decorative
                          />
                        ) : (
                          <CreatorAvatar
                            src="/images/creator-front.jpg"
                            sizes="110px"
                          />
                        )}
                        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-1.5 py-[1px] text-[7px] font-medium text-white">
                          {feedSwapped ? 'Back' : 'Front'}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        {feedSwapped ? (
                          <CreatorAvatar
                            src="/images/creator-front.jpg"
                            sizes="110px"
                          />
                        ) : (
                          <Scene
                            sizes="110px"
                            className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                            decorative
                          />
                        )}
                        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-1.5 py-[1px] text-[7px] font-medium text-white">
                          {feedSwapped ? 'Front' : 'Back'}
                        </span>
                      </div>
                    </div>
                  )}

                  {feedLayout === 'PiP' && (
                    <div className="relative h-full w-full">
                      {feedSwapped ? (
                        <CreatorAvatar
                          src="/images/creator-front.jpg"
                          sizes="210px"
                        />
                      ) : (
                        <Scene
                          sizes="210px"
                          className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                          decorative
                        />
                      )}
                      <div className="absolute bottom-2 right-2 h-16 w-12 overflow-hidden rounded-lg border-[1.5px] border-white/90 bg-[#2b2824] shadow-xl transition-all duration-300">
                        {feedSwapped ? (
                          <Scene sizes="60px" className="brightness-95" decorative />
                        ) : (
                          <CreatorAvatar
                            src="/images/creator-pip.jpg"
                            sizes="60px"
                          />
                        )}
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 rounded bg-black/75 px-1 text-[6px] text-white">
                          {feedSwapped ? 'Back' : 'Front'}
                        </span>
                      </div>
                    </div>
                  )}

                  {feedLayout === 'Diagonal' && (
                    <div className="relative h-full w-full overflow-hidden">
                      <div className="absolute inset-0">
                        {feedSwapped ? (
                          <CreatorAvatar
                            src="/images/creator-front.jpg"
                            sizes="210px"
                          />
                        ) : (
                          <Scene
                            sizes="210px"
                            className="brightness-[0.9]"
                            decorative
                          />
                        )}
                      </div>
                      <div
                        className="absolute inset-0 border-l-2 border-white/80"
                        style={{
                          clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 28% 100%)',
                        }}
                      >
                        {feedSwapped ? (
                          <Scene
                            sizes="210px"
                            className="brightness-[0.92]"
                            decorative
                          />
                        ) : (
                          <CreatorAvatar
                            src="/images/creator-front.jpg"
                            sizes="210px"
                          />
                        )}
                      </div>
                      <span className="absolute bottom-1.5 left-2 rounded-full bg-black/70 px-1.5 py-[1px] text-[7px] text-white">
                        {feedSwapped ? 'Front' : 'Back'}
                      </span>
                      <span className="absolute bottom-1.5 right-2 rounded-full bg-black/70 px-1.5 py-[1px] text-[7px] text-white">
                        {feedSwapped ? 'Back' : 'Front'}
                      </span>
                    </div>
                  )}

                  <div className="absolute left-2 top-2 z-10 flex gap-0.5 rounded-full border border-white/15 bg-black/65 p-0.5 backdrop-blur-md">
                    {(['Split', 'PiP', 'Diagonal'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setFeedAutoLoop(false);
                          setFeedLayout(option);
                        }}
                        aria-pressed={feedLayout === option}
                        className={`cursor-pointer rounded-full px-1.5 py-[2px] font-mono text-[7px] transition-colors ${feedLayout === option ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-[#c2beb6] hover:text-white'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative z-20 bg-[#0d0e0d] px-2.5 pb-2 pt-1.5">
                  <div className="flex items-center justify-center gap-3.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white">
                      <span className="h-5 w-5 rounded-full bg-[#e63946]" />
                    </span>
                  </div>
                  <div className="mx-auto mt-1 flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716] p-0.5">
                    <span className="px-1.5 py-[1px] text-[7px] text-[#bcbab4]">
                      Dual
                    </span>
                    <span className="px-1.5 py-[1px] text-[7px] text-[#bcbab4]">
                      Single
                    </span>
                    <span className="rounded-full bg-[#f2efe9] px-1.5 py-[1px] text-[7px] font-semibold text-[#1a1a1a]">
                      F/B
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 03: Voice Teleprompter */}
        <div
          ref={(el) => {
            cardRefs.current[2] = el;
          }}
          className="w-[88vw] max-w-[390px] shrink-0 snap-start min-[768px]:w-auto min-[768px]:max-w-none xl:col-span-2"
        >
          <BentoCard glow="amber">
            <div className="flex h-full flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:gap-5">
              {/* Mobile crisp authentic screenshot */}
              <div className="flex justify-center min-[768px]:hidden">
                <Image
                  src="/images/cameon-voice-teleprompter.webp"
                  alt="Cameon voice-synced teleprompter card positioned cleanly near the iPhone camera lens"
                  width={720}
                  height={1048}
                  loading="lazy"
                  sizes="220px"
                  className="h-[254px] w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                />
              </div>

              <div className="w-full min-w-0 min-[768px]:order-1 min-[768px]:flex-1">
                <h2 className={headingClass}>
                  <span className="min-[768px]:hidden">Voice Teleprompter</span>
                  <span className="hidden min-[768px]:inline">
                    A Teleprompter That Follows Your Voice
                  </span>
                </h2>
                <p className={`${descClass} line-clamp-2 min-[768px]:hidden`}>
                  Scripts pace naturally with your voice on device.
                </p>
                <p className={`${descClass} hidden min-[768px]:block`}>
                  Read scripts while looking into the lens. Voice sync paces
                  naturally with on-device audio processing.
                </p>
                <TrackedLink
                  href="/voice-teleprompter"
                  eventName="feature_cta_click"
                  location="bento_teleprompter"
                  feature="voice-teleprompter"
                  className={guideLinkClass}
                >
                  <span className="min-[768px]:hidden">Learn more</span>
                  <span className="hidden min-[768px]:inline">
                    Voice teleprompter guide
                  </span>
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              {/* Desktop interactive preview preserved */}
              <div
                className={`${desktopPreviewClass} h-[268px] w-[201px] bg-[#181512] min-[768px]:order-2 xl:h-[272px] xl:w-[204px]`}
              >
                <div className="pointer-events-none absolute inset-0 opacity-75">
                  <CreatorAvatar src="/images/creator-studio.jpg" sizes="210px" />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80" />

                {safeZones && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 inset-y-8 border-x border-dashed border-[#e63946]/70"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between px-2.5 pt-2.5">
                  <span className="rounded-full border border-white/15 bg-black/55 px-1.5 py-0.5 font-mono text-[7px] text-white backdrop-blur-md">
                    ON-DEVICE
                  </span>
                  <span className="flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-1.5 py-0.5 font-mono text-[7px] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                    VOICE
                  </span>
                </div>

                <div className="relative z-10 mx-2 rounded-xl border border-white/15 bg-[#221e1a]/92 p-2.5 shadow-xl backdrop-blur-xl">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1 font-mono text-[7px] tracking-[0.1em] text-[#d6d2c9]">
                      <span className="h-1 w-1 rounded-full bg-[#e63946]" />
                      SCRIPT
                    </span>
                    <span className="flex items-center gap-0.5" aria-hidden="true">
                      {[0, 120, 240, 90].map((delay, i) => (
                        <span
                          key={i}
                          style={{ animationDelay: `${delay}ms` }}
                          className="inline-block h-2 w-[2px] origin-bottom rounded-full bg-[#c4c0b8] motion-safe:animate-[wave-bar_1s_ease-in-out_infinite]"
                        />
                      ))}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label="Advance teleprompter script preview"
                    onClick={() =>
                      setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length)
                    }
                    className="w-full cursor-pointer text-left text-[11px] leading-[1.38] text-[#ece8e0]"
                  >
                    <span>{PROMPTER_LINES[prompterCue].before} </span>
                    <span className="mt-1 inline-block rounded bg-[#f2efe9] px-1 py-0.5 font-semibold text-[#1a1a1a]">
                      {PROMPTER_LINES[prompterCue].highlight}
                    </span>
                  </button>
                </div>

                <div className="relative z-10 flex items-center justify-between px-2.5 pb-2.5">
                  <button
                    type="button"
                    onClick={() => setSafeZones((v) => !v)}
                    aria-pressed={safeZones}
                    className="flex min-h-7 cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-[#232323]/90 px-2 py-0.5 font-mono text-[7px] text-[#d6d2c9]"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${safeZones ? 'bg-[#e63946]' : 'bg-[#666]'}`}
                    />
                    SAFE
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length)
                    }
                    className="min-h-7 cursor-pointer rounded-full border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[7px] text-[#f2efe9]"
                  >
                    NEXT →
                  </button>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 04: Private Library */}
        <div
          ref={(el) => {
            cardRefs.current[3] = el;
          }}
          className="w-[88vw] max-w-[390px] shrink-0 snap-start min-[768px]:w-auto min-[768px]:max-w-none xl:col-span-3"
        >
          <BentoCard glow="graphite">
            <div className="flex h-full flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:gap-7">
              {/* Mobile crisp authentic screenshot */}
              <div className="flex justify-center min-[768px]:hidden">
                <Image
                  src="/images/cameon-recording-library.webp"
                  alt="Cameon Saved Recordings library displaying Dual, Single, and Front/Back takes without watermarks"
                  width={720}
                  height={1033}
                  loading="lazy"
                  sizes="220px"
                  className="h-[254px] w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                />
              </div>

              <div className="w-full min-w-0 min-[768px]:order-1 min-[768px]:flex-1">
                <h2 className={headingClass}>
                  <span className="min-[768px]:hidden">Private Library</span>
                  <span className="hidden min-[768px]:inline">
                    Your Recordings Stay Yours
                  </span>
                </h2>
                <p className={`${descClass} line-clamp-2 min-[768px]:hidden`}>
                  No account needed. Exports stay clean and watermark-free.
                </p>
                <p className={`${descClass} hidden min-[768px]:block`}>
                  No account required. Cameon processes your footage on device
                  and saves clean, watermark-free exports.
                </p>
                <TrackedLink
                  href="/privacy"
                  eventName="feature_cta_click"
                  location="bento_privacy"
                  feature="on-device-privacy"
                  className={guideLinkClass}
                >
                  <span className="min-[768px]:hidden">Learn more</span>
                  <span className="hidden min-[768px]:inline">
                    Read privacy details
                  </span>
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              {/* Desktop interactive preview preserved */}
              <div
                className={`${desktopPreviewClass} h-[288px] w-[216px] bg-[#141413] p-2.5 min-[768px]:order-2 xl:h-[296px] xl:w-[222px]`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-[10px] text-[#bcbab4]">
                    ‹
                  </span>
                  <span className="text-[10px] font-semibold tracking-tight text-[#f2efe9]">
                    Saved Recordings
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-[8px] text-[#bcbab4]">
                    ⚙
                  </span>
                </div>

                <div className="grid flex-1 grid-cols-2 gap-1.5 overflow-hidden">
                  {LIBRARY_TAKES.map((take, idx) => {
                    const isHighlighted = idx === activeTakeIdx;
                    return (
                      <div
                        key={take.id}
                        className={`flex flex-col overflow-hidden rounded-lg border bg-[#20201e] transition-colors duration-300 ${isHighlighted ? 'border-[#e63946]/70' : 'border-white/10'}`}
                      >
                        <div className="relative flex-1 overflow-hidden">
                          <Scene
                            sizes="100px"
                            className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
                            decorative
                          />
                          {take.kind === 'split' && (
                            <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/40 bg-[#2a2723]">
                              <CreatorAvatar
                                src="/images/creator-pip.jpg"
                                sizes="50px"
                              />
                            </div>
                          )}
                          {(take.kind === 'pip' || take.kind === 'pip-warm') && (
                            <div className="absolute right-1 top-1 h-5 w-5 overflow-hidden rounded border border-white/75 bg-[#2a2723]">
                              <CreatorAvatar
                                src={
                                  take.kind === 'pip'
                                    ? '/images/creator-pip.jpg'
                                    : '/images/creator-front.jpg'
                                }
                                sizes="30px"
                              />
                            </div>
                          )}
                          <span className="absolute left-1 top-1 rounded-full bg-black/75 px-1 py-[1px] text-[6px] font-semibold text-white">
                            {take.badge}
                          </span>
                          <span className="absolute bottom-1 left-1 rounded bg-black/75 px-1 font-mono text-[6px] text-white">
                            {take.duration}
                          </span>
                        </div>
                        <div className="px-1.5 py-1">
                          <p className="text-[8px] font-semibold text-[#f2efe9]">
                            {take.id}
                          </p>
                          <p className="truncate font-mono text-[6px] text-[#b5b2ac]">
                            {take.meta}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Subtle mobile pagination indicators */}
      <div
        className="mt-3.5 flex items-center justify-center gap-1.5 min-[768px]:hidden"
        role="tablist"
        aria-label="Feature slides"
      >
        {MOBILE_DOT_LABELS.map((label, idx) => {
          const isActive = activeSlide === idx;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${label}`}
              onClick={() => handleGoToSlide(idx)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${isActive ? 'w-5 bg-[#e63946]' : 'w-1.5 bg-white/25 hover:bg-white/40'}`}
            />
          );
        })}
      </div>
    </section>
  );
}

function BentoCard({
  glow,
  featured = false,
  children,
}: {
  glow: GlowTone;
  featured?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`group relative flex h-auto flex-col overflow-hidden rounded-[20px] border p-5 shadow-[0_12px_28px_rgba(0,0,0,0.3)] transition-[border-color,box-shadow] duration-[350ms] ease-out min-[768px]:bg-gradient-to-b min-[768px]:from-[#232321] min-[768px]:to-[#1a1a19] min-[768px]:p-7 min-[768px]:shadow-[0_14px_32px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.05)] min-[768px]:hover:border-white/[0.16] min-[768px]:hover:shadow-[0_20px_44px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.08)] lg:h-[364px] xl:h-[368px] ${MOBILE_GRADIENTS[glow]} ${featured ? 'border-white/[0.11]' : 'border-white/[0.08]'}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 hidden opacity-90 transition-opacity duration-[350ms] group-hover:opacity-100 min-[768px]:block ${GLOW_STYLES[glow]}`}
      />
      <div className="relative flex flex-1 flex-col justify-center">
        {children}
      </div>
    </article>
  );
}

function CreatorAvatar({ src, sizes }: { src: string; sizes: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      loading="lazy"
      sizes={sizes}
      className="object-cover object-top"
      aria-hidden="true"
    />
  );
}
