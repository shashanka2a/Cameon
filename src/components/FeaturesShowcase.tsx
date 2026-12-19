'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Scene } from './Scene';
import { TrackedLink } from './TrackedLinks';
import { Icon } from './Icons';

const micro = 'font-mono text-xs uppercase tracking-[0.13em]';
const button =
  'min-h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] cursor-pointer';

type FeedLayout = 'Split' | 'PiP' | 'Diagonal';

const LIBRARY_TAKES = [
  {
    id: 'Take 001',
    badge: 'Dual',
    duration: '0:58',
    meta: '4K · 60 FPS · Today, 5:02 PM',
    kind: 'pip',
  },
  {
    id: 'Take 002',
    badge: 'Front/Back',
    duration: '1:24',
    meta: '4K · 60 FPS · Today, 4:15 PM',
    kind: 'split',
  },
  {
    id: 'Take 003',
    badge: 'Single',
    duration: '2:36',
    meta: '2160p · 30 FPS · Yesterday',
    kind: 'single',
  },
  {
    id: 'Take 004',
    badge: 'Dual',
    duration: '1:10',
    meta: '4K · 24 FPS · Yesterday',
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

const PRO_CONTROL_PILLS = [
  'Exposure',
  'ISO',
  'Shutter Speed',
  'White Balance',
  'External Mic',
  '4K 60 FPS',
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

  return (
    <section
      id="features"
      aria-label="Cameon recording capabilities"
      className="mx-auto max-w-[1328px] scroll-mt-28 px-6 pb-14 lg:px-10"
    >
      <div className="mb-8 flex items-end justify-between gap-5">
        <div>
          <p className={`${micro} mb-3 text-[#9b9890]`}>
            01 / BUILT FOR THE WAY YOU CREATE
          </p>
          <p className="text-3xl font-medium tracking-[-0.05em] md:text-[42px]">
            Less setup. More making.
          </p>
        </div>
        <p className="hidden max-w-62 text-sm leading-6 text-[#b3b0a9] md:block">
          Built for iPhone and iPad creators filming across every screen.
        </p>
      </div>

      {/* Asymmetric Bento Grid: 7+5 over 5+7 plus Pro Camera Controls row */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Bento 01 (Wide Flagship — 7 cols): Dual-Format Capture */}
        <BentoCard
          className="lg:col-span-7"
          tag="01 · DUAL-RATIO CAPTURE"
          featured
        >
          <div className="grid flex-1 items-center gap-6 md:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[32px] md:leading-[1.1]">
                  Record Portrait and Landscape at Once
                </h2>
                <p className="mt-3.5 text-[15px] leading-6 text-[#c4c1ba]">
                  Capture a vertical 9:16 video and a horizontal 16:9 video in a
                  single take. Create content for Instagram Reels, TikTok, YouTube
                  Shorts and YouTube without filming twice.
                </p>
                <TrackedLink
                  href="/record-vertical-and-horizontal-video"
                  eventName="feature_cta_click"
                  location="bento_dual_format"
                  feature="dual-format"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.11em] text-[#f2efe9] underline decoration-[#e63946]/70 underline-offset-4 transition-colors hover:text-white"
                >
                  Dual-format recording guide
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              <div className="space-y-3 border-t border-[#2e2e2b] pt-4">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#d4d0c8]">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
                    />
                    9:16 Vertical
                  </span>
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
                    />
                    16:9 Widescreen
                  </span>
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#e63946]"
                    />
                    No Cropping Compromise
                  </span>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9b9890]">
                  ACTIVE PREVIEW · {portraitPrimary ? '9:16 PORTRAIT' : '16:9 LANDSCAPE'}
                </p>
              </div>
            </div>

            {/* Interactive 3:4 Dual-Lens Preview */}
            <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#0e0f0e]">
              <Scene
                sizes="(max-width: 768px) 92vw, 340px"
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
                  4K RES 60 FPS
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
                  className={`relative h-[94px] w-[58px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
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
                  className={`mr-6 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/65 text-[10px] text-white backdrop-blur-md transition-transform duration-500 ${portraitPrimary ? 'rotate-0' : 'rotate-180'}`}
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
                  className={`relative h-[54px] w-[96px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${!portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                >
                  <Scene sizes="120px" className="brightness-95" decorative />
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] text-white">
                    16:9
                  </span>
                </button>
              </div>

              <div className="relative z-10 bg-black/55 px-3.5 pb-3 pt-2.5 backdrop-blur-md">
                <div className="mb-2 flex items-center justify-center gap-5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[9px] text-white">
                    1×
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white">
                    <span className="h-7 w-7 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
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
                    Single Lens
                  </span>
                  <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                    Front/Back
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Bento 02 (Compact Tall — 5 cols): Front & Back Dual Camera */}
        <BentoCard className="lg:col-span-5" tag="02 · FRONT & BACK LENS">
          <div className="relative mx-auto mb-5 flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#0e0f0e]">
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
                className="cursor-pointer rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-[#f2efe9] backdrop-blur-md hover:bg-black/80"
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
                    <CreatorAvatar src="/images/creator-front.jpg" sizes="330px" />
                  ) : (
                    <Scene
                      sizes="330px"
                      className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                      decorative
                    />
                  )}
                  <div className="absolute bottom-3 right-3 h-24 w-18 overflow-hidden rounded-2xl border-2 border-white/90 bg-[#2b2824] shadow-2xl transition-all duration-500">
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
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="330px" />
                    ) : (
                      <Scene
                        sizes="330px"
                        className="brightness-[0.9]"
                        decorative
                      />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 border-l-2 border-white/80"
                    style={{ clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 28% 100%)' }}
                  >
                    {feedSwapped ? (
                      <Scene
                        sizes="330px"
                        className="brightness-[0.92]"
                        decorative
                      />
                    ) : (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="330px" />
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

            <div className="relative z-20 bg-[#0d0e0d] px-3.5 pb-3 pt-2.5">
              <div className="mb-2 flex items-center justify-center gap-5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[9px] text-white">
                  1×
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white">
                  <span className="h-7 w-7 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/75">
                  <span className="h-4 w-4 rounded-full bg-white" />
                </span>
              </div>
              <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716] p-0.5">
                <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                  Dual Lens
                </span>
                <span className="px-2 py-0.5 text-[9px] text-[#bcbab4]">
                  Single Lens
                </span>
                <span className="rounded-full bg-[#f2efe9] px-2 py-0.5 text-[9px] font-semibold text-[#1a1a1a]">
                  Front/Back
                </span>
              </div>
            </div>
          </div>

          <h2 className="mb-1.5 text-xl font-medium tracking-[-0.035em] text-[#f2efe9]">
            Record Front and Back Cameras Together
          </h2>
          <p className="text-[15px] leading-6 text-[#c4c1ba]">
            Capture your reaction and the scene in front of you simultaneously.
            Choose picture-in-picture, split screen or diagonal layouts and
            switch camera feeds while filming.
          </p>
          <TrackedLink
            href="/dual-camera-iphone"
            eventName="feature_cta_click"
            location="bento_front_back"
            feature="dual-camera"
            className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.11em] text-[#f2efe9] underline decoration-[#e63946]/70 underline-offset-4 transition-colors hover:text-white"
          >
            Front &amp; back camera guide
            <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
          </TrackedLink>
        </BentoCard>

        {/* Bento 03 (Compact Tall — 5 cols): Voice-Synced Teleprompter */}
        <BentoCard
          className="lg:col-span-5"
          tag="03 · VOICE-TRACKED TELEPROMPTER"
        >
          <div className="relative mx-auto mb-5 flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#181512]">
            <div className="pointer-events-none absolute inset-0 opacity-75">
              <CreatorAvatar src="/images/creator-studio.jpg" sizes="330px" />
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
                className="w-full cursor-pointer text-left text-[13px] leading-5 text-[#e8e4dc]"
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
                className={`${button} flex items-center gap-1.5 rounded-full border border-[#3d3d3a] bg-[#232323]/90 px-2.5 py-1 font-mono text-[9px] text-[#c4c0b8] backdrop-blur-md`}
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
                className="cursor-pointer rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[9px] text-[#f2efe9] backdrop-blur-md hover:border-[#777268]"
              >
                NEXT LINE →
              </button>
            </div>
          </div>

          <h2 className="mb-1.5 text-xl font-medium tracking-[-0.035em] text-[#f2efe9]">
            A Teleprompter That Follows Your Voice
          </h2>
          <p className="text-[15px] leading-6 text-[#c4c1ba]">
            Read your script while looking into the camera. Cameon&apos;s
            voice-synced teleprompter follows your speaking pace with on-device
            processing.
          </p>
          <TrackedLink
            href="/voice-teleprompter"
            eventName="feature_cta_click"
            location="bento_teleprompter"
            feature="voice-teleprompter"
            className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.11em] text-[#f2efe9] underline decoration-[#e63946]/70 underline-offset-4 transition-colors hover:text-white"
          >
            Voice teleprompter guide
            <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
          </TrackedLink>
        </BentoCard>

        {/* Bento 04 (Wide Anchor — 7 cols): Private Library & Clean Exports */}
        <BentoCard
          className="lg:col-span-7"
          tag="04 · ON-DEVICE PRIVACY & EXPORTS"
        >
          <div className="grid flex-1 items-center gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[30px] md:leading-[1.12]">
                  Your Recordings Stay Yours
                </h2>
                <p className="mt-3.5 text-[15px] leading-6 text-[#c4c1ba]">
                  Record without creating an account. Cameon processes your
                  footage on your device and saves videos without a watermark.
                </p>
                <TrackedLink
                  href="/privacy"
                  eventName="feature_cta_click"
                  location="bento_privacy"
                  feature="on-device-privacy"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.11em] text-[#f2efe9] underline decoration-[#e63946]/70 underline-offset-4 transition-colors hover:text-white"
                >
                  Read privacy details
                  <Icon name="arrow" className="!h-3.5 !w-3.5 text-[#e63946]" />
                </TrackedLink>
              </div>

              <div className="space-y-2 border-t border-[#2e2e2b] pt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9b9890]">
                <p className="text-[#d4d0c8]">ON-DEVICE · NO ACCOUNT REQUIRED</p>
                <p>CLEAN LOCAL EXPORTS · NO WATERMARKS</p>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[330px] flex-col overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#141413] p-3.5">
              <div className="mb-3.5 flex items-center justify-between">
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
                      className={`flex flex-col overflow-hidden rounded-xl border bg-[#20201e] transition-all duration-500 ${isHighlighted ? 'border-[#e63946]/75 shadow-[0_0_18px_rgba(230,57,70,0.16)]' : 'border-white/10'}`}
                    >
                      <div className="relative flex-1 overflow-hidden">
                        <Scene
                          sizes="160px"
                          className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
                          decorative
                        />
                        {take.kind === 'split' && (
                          <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/40 bg-[#2a2723]">
                            <CreatorAvatar src="/images/creator-pip.jpg" sizes="90px" />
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
                        <p className="truncate font-mono text-[8px] text-[#a8a6a0]">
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

        {/* Bento 05 (Full-Width Studio Strip — 12 cols): Professional Camera Controls */}
        <BentoCard
          className="lg:col-span-12"
          tag="05 · MANUAL EXPOSURE, ISO, SHUTTER & AUDIO"
        >
          <div className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[32px] md:leading-[1.12]">
                Professional Camera Controls
              </h2>
              <p className="mt-3.5 max-w-2xl text-[15px] leading-6 text-[#c4c1ba]">
                Record in up to 4K at 60 FPS on supported devices and modes.
                Adjust exposure, ISO, shutter speed and white balance for more
                control over your footage, with external microphone support for
                cleaner audio.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {PRO_CONTROL_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#3a3a36] bg-[#161615] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d4d0c8]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-[240px]">
              <div className="overflow-hidden rounded-3xl border border-[#3d3d3a] bg-[#0d0d0d] p-2">
                <Image
                  src="/images/cameon-4k-camera-controls.webp"
                  alt="Cameon iPhone camera interface displaying 4K resolution at 60 FPS, grid framing lines, lens zoom control, and manual settings"
                  width={720}
                  height={1377}
                  loading="lazy"
                  sizes="240px"
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

function BentoCard({
  tag,
  featured = false,
  className = '',
  children,
}: {
  tag: string;
  featured?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          '--spot-x',
          `${event.clientX - bounds.left}px`,
        );
        event.currentTarget.style.setProperty(
          '--spot-y',
          `${event.clientY - bounds.top}px`,
        );
      }}
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#20201f] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[border-color,box-shadow] duration-500 hover:shadow-[0_24px_60px_#0006,inset_0_1px_0_rgba(255,255,255,0.08)] ${featured ? 'border-[#44423c] hover:border-[#7d786e]' : 'border-[#32322f] hover:border-[#626059]'} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),#f2efe90a,transparent)]"
      />
      <div
        className={`${micro} relative mb-5 flex items-center justify-between gap-2 text-[#9b9890]`}
      >
        <span>{tag}</span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#45443f] transition-colors duration-300 group-hover:bg-[#e63946]"
        />
      </div>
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
