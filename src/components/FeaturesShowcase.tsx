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
    'bg-[radial-gradient(circle_at_55%_45%,rgba(234,122,61,0.16),rgba(230,57,70,0.05)_50%,transparent_75%)]',
  alpine:
    'bg-[radial-gradient(circle_at_50%_45%,rgba(86,141,189,0.16),rgba(56,112,158,0.05)_50%,transparent_75%)]',
  amber:
    'bg-[radial-gradient(circle_at_50%_42%,rgba(222,158,76,0.16),rgba(176,108,42,0.05)_50%,transparent_75%)]',
  graphite:
    'bg-[radial-gradient(circle_at_55%_45%,rgba(176,174,168,0.11),rgba(120,120,116,0.04)_52%,transparent_75%)]',
};

const MOBILE_FEATURE_TABS = [
  'Dual Format',
  'Front & Back',
  'Teleprompter',
  'Privacy & Library',
] as const;

const LIBRARY_TAKES = [
  {
    id: 'Take 001',
    badge: 'Dual',
    duration: '0:58',
    meta: '4K · 60 FPS',
    kind: 'pip',
  },
  {
    id: 'Take 002',
    badge: 'Front/Back',
    duration: '1:24',
    meta: '4K · 60 FPS',
    kind: 'split',
  },
  {
    id: 'Take 003',
    badge: 'Single',
    duration: '2:36',
    meta: '2160p · 30 FPS',
    kind: 'single',
  },
  {
    id: 'Take 004',
    badge: 'Dual',
    duration: '1:10',
    meta: '4K · 24 FPS',
    kind: 'pip-warm',
  },
] as const;

const PROMPTER_LINES = [
  {
    before: "Hi, I'm reviewing the new camera app — it's simple, powerful, and",
    highlight: 'perfect for creators.',
  },
  {
    before: 'Capture 9:16 vertical and 16:9 widescreen simultaneously —',
    highlight: 'ready for any platform.',
  },
  {
    before: 'Stay locked on your lens while your script paces cleanly —',
    highlight: 'on-device voice sync.',
  },
] as const;

export function FeaturesShowcase() {
  const [portraitPrimary, setPortraitPrimary] = useState(true);
  const [dualAutoLoop, setDualAutoLoop] = useState(true);

  const [feedLayout, setFeedLayout] = useState<FeedLayout>('Split');
  const [feedSwapped, setFeedSwapped] = useState(false);
  const [feedAutoLoop, setFeedAutoLoop] = useState(true);

  const [safeZones, setSafeZones] = useState(true);
  const [prompterCue, setPrompterCue] = useState(0);

  const [activeTakeIdx, setActiveTakeIdx] = useState(0);
  const [activeMobileTab, setActiveMobileTab] = useState(0);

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
    }, 2600);

    return () => window.clearInterval(timer);
  }, [dualAutoLoop, feedAutoLoop]);

  const handleSelectMobileTab = (index: number) => {
    setActiveMobileTab(index);
    cardRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  const handleScrollerScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveMobileTab(closestIdx);
  };

  return (
    <section
      id="features"
      aria-label="Interactive feature showcase"
      className="mx-auto max-w-[1328px] scroll-mt-24 px-5 pb-8 pt-2 md:px-6 md:pb-12 md:pt-4 lg:px-10"
    >
      {/* Mobile swipe jump pills */}
      <div
        className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
        role="tablist"
        aria-label="Jump to feature demo"
      >
        {MOBILE_FEATURE_TABS.map((label, idx) => {
          const isActive = activeMobileTab === idx;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectMobileTab(idx)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
                isActive
                  ? 'border-[#f2efe9] bg-[#f2efe9] text-[#1a1a1a]'
                  : 'border-white/[0.1] bg-[#20201f] text-[#c8c5be] hover:border-white/[0.22]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Responsive: horizontal snap carousel on mobile, asymmetric 7+5 / 5+7 / 12 bento grid on desktop */}
      <div
        ref={scrollerRef}
        onScroll={handleScrollerScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-12 md:gap-5 md:overflow-visible md:pb-0"
      >
        {/* Card 01: Dual-Format Recording (Warm sunset ambient glow) */}
        <div
          ref={(el) => {
            cardRefs.current[0] = el;
          }}
          className="w-[86vw] max-w-[350px] shrink-0 snap-center md:col-span-7 md:w-auto md:max-w-none"
        >
          <BentoCard glow="sunset" featured className="h-full">
            <div className="grid flex-1 items-center gap-5 md:grid-cols-[0.9fr_1.1fr] md:gap-6">
              <div className="order-2 flex flex-col justify-between gap-4 md:order-1 md:gap-6">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#f5f5f3] md:text-[30px] md:leading-[1.12]">
                    Record Portrait and Landscape at Once
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-[#d5d2cb] md:mt-3.5 md:text-[15px]">
                    Capture a vertical 9:16 video and a horizontal 16:9 video in
                    a single take. Create content for Instagram Reels, TikTok,
                    YouTube Shorts and YouTube without filming twice.
                  </p>
                  <TrackedLink
                    href="/record-vertical-and-horizontal-video"
                    eventName="feature_cta_click"
                    location="bento_dual_format"
                    feature="dual-format"
                    className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#f5f5f3] underline decoration-[#e63946]/80 underline-offset-4 transition-colors duration-300 hover:text-white"
                  >
                    Dual-format recording guide
                    <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                  </TrackedLink>
                </div>
              </div>

              <div className="order-1 mx-auto flex aspect-[3/4] w-full max-w-[238px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0e0f0e] shadow-[0_24px_50px_rgba(0,0,0,0.7)] transition-transform duration-[380ms] ease-out group-hover:-translate-y-1 group-hover:scale-[1.015] motion-reduce:transform-none sm:max-w-[280px] md:order-2 md:max-w-[368px]">
                <Scene
                  sizes="(max-width: 768px) 80vw, 370px"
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

                <div className="relative z-10 flex items-center justify-between px-3.5 pt-3">
                  <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                    4K 60 FPS
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                    0:00
                  </span>
                </div>

                <div className="relative z-10 mr-3.5 flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    aria-label="Preview 9:16 vertical format"
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary(true);
                    }}
                    className={`relative h-[88px] w-[54px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-[350ms] md:h-[104px] md:w-[64px] ${portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                  >
                    <Scene sizes="80px" className="brightness-95" decorative />
                    <span className="absolute inset-x-1 bottom-1 rounded bg-black/75 py-0.5 text-center font-mono text-[8px] text-white">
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
                    className={`mr-6 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/65 text-[10px] text-white backdrop-blur-md transition-transform duration-[350ms] ${portraitPrimary ? 'rotate-0' : 'rotate-180'}`}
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
                    className={`relative h-[50px] w-[88px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-[350ms] md:h-[58px] md:w-[104px] ${!portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                  >
                    <Scene sizes="120px" className="brightness-95" decorative />
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] text-white">
                      16:9
                    </span>
                  </button>
                </div>

                <div className="relative z-10 bg-black/55 px-3.5 pb-2.5 pt-2 backdrop-blur-md">
                  <div className="mb-1.5 flex items-center justify-center gap-5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[9px] text-white">
                      1×
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white">
                      <span className="h-6 w-6 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/75">
                      <span className="h-4 w-4 rounded-full bg-white" />
                    </span>
                  </div>
                  <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716]/90 p-0.5">
                    <span className="rounded-full bg-[#f2efe9] px-2 py-0.5 text-[9px] font-semibold text-[#1a1a1a]">
                      Dual Lens
                    </span>
                    <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                      Single
                    </span>
                    <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                      Front/Back
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 02: Front & Back Dual Camera (Muted alpine blue glow) */}
        <div
          ref={(el) => {
            cardRefs.current[1] = el;
          }}
          className="w-[86vw] max-w-[350px] shrink-0 snap-center md:col-span-5 md:w-auto md:max-w-none"
        >
          <BentoCard glow="alpine" className="h-full justify-between">
            <div className="relative mx-auto mb-4 flex aspect-[3/4] w-full max-w-[238px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0e0f0e] shadow-[0_24px_50px_rgba(0,0,0,0.7)] transition-transform duration-[380ms] ease-out group-hover:-translate-y-1 group-hover:scale-[1.015] motion-reduce:transform-none sm:max-w-[280px] md:mb-5 md:max-w-[368px]">
              <div className="relative z-20 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-3.5 pb-2.5 pt-3">
                <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                  MULTI-CAM
                </span>
                <button
                  type="button"
                  aria-label="Swap front and back camera feeds"
                  onClick={() => {
                    setFeedAutoLoop(false);
                    setFeedSwapped((v) => !v);
                  }}
                  className="cursor-pointer rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-[#f2efe9] backdrop-blur-md transition-colors hover:bg-black/80"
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
                          sizes="200px"
                          className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                          decorative
                        />
                      ) : (
                        <CreatorAvatar src="/images/creator-front.jpg" sizes="200px" />
                      )}
                      <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                        {feedSwapped ? 'Back' : 'Front'}
                      </span>
                    </div>
                    <div className="relative overflow-hidden">
                      {feedSwapped ? (
                        <CreatorAvatar src="/images/creator-front.jpg" sizes="200px" />
                      ) : (
                        <Scene
                          sizes="200px"
                          className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                          decorative
                        />
                      )}
                      <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                        {feedSwapped ? 'Front' : 'Back'}
                      </span>
                    </div>
                  </div>
                )}

                {feedLayout === 'PiP' && (
                  <div className="relative h-full w-full">
                    {feedSwapped ? (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="360px" />
                    ) : (
                      <Scene
                        sizes="360px"
                        className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                        decorative
                      />
                    )}
                    <div className="absolute bottom-3 right-3 h-24 w-18 overflow-hidden rounded-2xl border-2 border-white/90 bg-[#2b2824] shadow-2xl transition-all duration-[350ms]">
                      {feedSwapped ? (
                        <Scene sizes="120px" className="brightness-95" decorative />
                      ) : (
                        <CreatorAvatar src="/images/creator-pip.jpg" sizes="120px" />
                      )}
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-1.5 py-0.5 text-[8px] text-white">
                        {feedSwapped ? 'Back' : 'Front'}
                      </span>
                    </div>
                  </div>
                )}

                {feedLayout === 'Diagonal' && (
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="absolute inset-0">
                      {feedSwapped ? (
                        <CreatorAvatar src="/images/creator-front.jpg" sizes="360px" />
                      ) : (
                        <Scene
                          sizes="360px"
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
                          sizes="360px"
                          className="brightness-[0.92]"
                          decorative
                        />
                      ) : (
                        <CreatorAvatar src="/images/creator-front.jpg" sizes="360px" />
                      )}
                    </div>
                    <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? 'Front' : 'Back'}
                    </span>
                    <span className="absolute bottom-2.5 right-3 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? 'Back' : 'Front'}
                    </span>
                  </div>
                )}

                <div className="absolute left-2.5 top-2.5 z-10 flex gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
                  {(['Split', 'PiP', 'Diagonal'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setFeedAutoLoop(false);
                        setFeedLayout(option);
                      }}
                      aria-pressed={feedLayout === option}
                      className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[9px] transition-colors ${feedLayout === option ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-[#c2beb6] hover:text-white'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative z-20 bg-[#0d0e0d] px-3.5 pb-2.5 pt-2">
                <div className="mb-1.5 flex items-center justify-center gap-5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[9px] text-white">
                    1×
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white">
                    <span className="h-6 w-6 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/75">
                    <span className="h-4 w-4 rounded-full bg-white" />
                  </span>
                </div>
                <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716] p-0.5">
                  <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                    Dual
                  </span>
                  <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                    Single
                  </span>
                  <span className="rounded-full bg-[#f2efe9] px-2 py-0.5 text-[9px] font-semibold text-[#1a1a1a]">
                    Front/Back
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-1.5 text-xl font-semibold tracking-[-0.03em] text-[#f5f5f3]">
                Record Front and Back Cameras Together
              </h2>
              <p className="text-sm leading-6 text-[#d5d2cb] md:text-[15px]">
                Capture your reaction and the scene in front of you
                simultaneously. Choose picture-in-picture, split screen or
                diagonal layouts and switch camera feeds while filming.
              </p>
              <TrackedLink
                href="/dual-camera-iphone"
                eventName="feature_cta_click"
                location="bento_front_back"
                feature="dual-camera"
                className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#f5f5f3] underline decoration-[#e63946]/80 underline-offset-4 transition-colors duration-300 hover:text-white"
              >
                Front &amp; back camera guide
                <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
              </TrackedLink>
            </div>
          </BentoCard>
        </div>

        {/* Card 03: Voice Teleprompter (Warm amber cinematic lighting) */}
        <div
          ref={(el) => {
            cardRefs.current[2] = el;
          }}
          className="w-[86vw] max-w-[350px] shrink-0 snap-center md:col-span-5 md:w-auto md:max-w-none"
        >
          <BentoCard glow="amber" className="h-full justify-between">
            <div className="relative mx-auto mb-4 flex aspect-[3/4] w-full max-w-[238px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#181512] shadow-[0_24px_50px_rgba(0,0,0,0.7)] transition-transform duration-[380ms] ease-out group-hover:-translate-y-1 group-hover:scale-[1.015] motion-reduce:transform-none sm:max-w-[280px] md:mb-5 md:max-w-[368px]">
              <div className="pointer-events-none absolute inset-0 opacity-75">
                <CreatorAvatar src="/images/creator-studio.jpg" sizes="360px" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80" />

              {safeZones && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 inset-y-11 border-x border-dashed border-[#e63946]/75"
                />
              )}

              <div className="relative z-10 flex items-center justify-between px-3.5 pt-3">
                <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                  ON-DEVICE AUDIO
                </span>
                <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                  VOICE SYNC
                </span>
              </div>

              <div className="relative z-10 mx-3.5 rounded-2xl border border-white/15 bg-[#221e1a]/90 p-3.5 shadow-2xl backdrop-blur-xl">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-[#d6d2c9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                    TELEPROMPTER
                  </span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {[0, 120, 240, 90, 180].map((delay, i) => (
                      <span
                        key={i}
                        style={{ animationDelay: `${delay}ms` }}
                        className="inline-block h-2.5 w-[2px] origin-bottom rounded-full bg-[#c4c0b8] motion-safe:animate-[wave-bar_1s_ease-in-out_infinite]"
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
                  className="w-full cursor-pointer text-left text-xs leading-5 text-[#e8e4dc] md:text-[13px]"
                >
                  <span>{PROMPTER_LINES[prompterCue].before} </span>
                  <span className="mt-1 inline-block rounded-md bg-[#f2efe9] px-1.5 py-0.5 font-semibold text-[#1a1a1a] transition-all duration-300">
                    {PROMPTER_LINES[prompterCue].highlight}
                  </span>
                </button>

                <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-[#a8a6a0]">
                  <span>CUE 0{prompterCue + 1} / 03</span>
                  <span>VOICE PACED</span>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between px-3.5 pb-3">
                <button
                  type="button"
                  onClick={() => setSafeZones((v) => !v)}
                  aria-pressed={safeZones}
                  className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#232323]/90 px-2.5 py-1 font-mono text-[9px] text-[#d6d2c9] backdrop-blur-md transition-colors hover:border-white/30"
                >
                  <span
                    className={`flex h-3.5 w-6 items-center rounded-full px-0.5 ${safeZones ? 'justify-end bg-[#e63946]' : 'bg-[#555]'}`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-white" />
                  </span>
                  SAFE ZONES
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length)
                  }
                  className="min-h-9 cursor-pointer rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[9px] text-[#f2efe9] backdrop-blur-md transition-colors hover:border-white/30"
                >
                  NEXT LINE →
                </button>
              </div>
            </div>

            <div>
              <h2 className="mb-1.5 text-xl font-semibold tracking-[-0.03em] text-[#f5f5f3]">
                A Teleprompter That Follows Your Voice
              </h2>
              <p className="text-sm leading-6 text-[#d5d2cb] md:text-[15px]">
                Read your script while looking into the camera. Cameon&apos;s
                voice-synced teleprompter follows your speaking pace with
                on-device processing.
              </p>
              <TrackedLink
                href="/voice-teleprompter"
                eventName="feature_cta_click"
                location="bento_teleprompter"
                feature="voice-teleprompter"
                className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#f5f5f3] underline decoration-[#e63946]/80 underline-offset-4 transition-colors duration-300 hover:text-white"
              >
                Voice teleprompter guide
                <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
              </TrackedLink>
            </div>
          </BentoCard>
        </div>

        {/* Card 04: Library & Privacy (Neutral graphite lighting) */}
        <div
          ref={(el) => {
            cardRefs.current[3] = el;
          }}
          className="w-[86vw] max-w-[350px] shrink-0 snap-center md:col-span-7 md:w-auto md:max-w-none"
        >
          <BentoCard glow="graphite" className="h-full">
            <div className="grid flex-1 items-center gap-5 md:grid-cols-[0.9fr_1.1fr] md:gap-6">
              <div className="order-2 flex flex-col justify-between gap-4 md:order-1 md:gap-6">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#f5f5f3] md:text-[30px] md:leading-[1.12]">
                    Your Recordings Stay Yours
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-[#d5d2cb] md:mt-3.5 md:text-[15px]">
                    Record without creating an account. Cameon processes your
                    footage on your device and saves videos without a watermark.
                  </p>
                  <TrackedLink
                    href="/privacy"
                    eventName="feature_cta_click"
                    location="bento_privacy"
                    feature="on-device-privacy"
                    className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#f5f5f3] underline decoration-[#e63946]/80 underline-offset-4 transition-colors duration-300 hover:text-white"
                  >
                    Read privacy details
                    <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                  </TrackedLink>
                </div>
              </div>

              <div className="order-1 relative mx-auto flex aspect-[3/4] w-full max-w-[238px] flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#141413] p-3 shadow-[0_24px_50px_rgba(0,0,0,0.7)] transition-transform duration-[380ms] ease-out group-hover:-translate-y-1 group-hover:scale-[1.015] motion-reduce:transform-none sm:max-w-[280px] md:order-2 md:max-w-[368px] md:p-3.5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-xs text-[#bcbab4]">
                    ‹
                  </span>
                  <span className="text-xs font-semibold tracking-tight text-[#f2efe9]">
                    Saved Recordings
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-[10px] text-[#bcbab4]">
                    ⚙
                  </span>
                </div>

                <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-hidden">
                  {LIBRARY_TAKES.map((take, idx) => {
                    const isHighlighted = idx === activeTakeIdx;
                    return (
                      <div
                        key={take.id}
                        className={`flex flex-col overflow-hidden rounded-xl border bg-[#20201e] transition-all duration-[350ms] ${isHighlighted ? 'border-[#e63946]/75 shadow-[0_0_18px_rgba(230,57,70,0.16)]' : 'border-white/10'}`}
                      >
                        <div className="relative flex-1 overflow-hidden">
                          <Scene
                            sizes="160px"
                            className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
                            decorative
                          />
                          {take.kind === 'split' && (
                            <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/40 bg-[#2a2723]">
                              <CreatorAvatar
                                src="/images/creator-pip.jpg"
                                sizes="90px"
                              />
                            </div>
                          )}
                          {(take.kind === 'pip' || take.kind === 'pip-warm') && (
                            <div className="absolute right-1.5 top-1.5 h-8 w-8 overflow-hidden rounded-lg border border-white/75 bg-[#2a2723]">
                              <CreatorAvatar
                                src={
                                  take.kind === 'pip'
                                    ? '/images/creator-pip.jpg'
                                    : '/images/creator-front.jpg'
                                }
                                sizes="60px"
                              />
                            </div>
                          )}
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-black/75 px-1.5 py-0.5 text-[8px] font-semibold text-white">
                            {take.badge}
                          </span>
                          <span className="absolute bottom-1.5 left-1.5 rounded bg-black/75 px-1 py-0.5 font-mono text-[8px] text-white">
                            {take.duration}
                          </span>
                        </div>
                        <div className="px-2 py-1.5">
                          <p className="text-[10px] font-semibold text-[#f2efe9]">
                            {take.id}
                          </p>
                          <p className="truncate font-mono text-[8px] text-[#b5b2ac]">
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
    </section>
  );
}

function BentoCard({
  glow,
  featured = false,
  className = '',
  children,
}: {
  glow: GlowTone;
  featured?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-[#232321] to-[#1a1a19] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,box-shadow] duration-[380ms] ease-out hover:border-white/[0.18] hover:shadow-[0_24px_56px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] md:p-6 ${featured ? 'border-white/[0.12]' : 'border-white/[0.08]'} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 opacity-85 transition-opacity duration-[400ms] group-hover:opacity-100 ${GLOW_STYLES[glow]}`}
      />
      <div className="relative flex flex-1 flex-col">{children}</div>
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
