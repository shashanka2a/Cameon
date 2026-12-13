'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Scene } from './Scene';

const micro = 'font-mono text-xs uppercase tracking-[0.13em]';
const button =
  'min-h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] cursor-pointer';

type LibraryFilter = 'All' | 'Dual' | 'Single' | 'Front/Back';
type FeedLayout = 'Split' | 'PiP' | 'Circle';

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
    highlight: 'zero retakes wasted.',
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

  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('All');
  const [activeTakeIdx, setActiveTakeIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      if (dualAutoLoop) {
        setPortraitPrimary((v) => !v);
      }
      if (feedAutoLoop) {
        setFeedLayout((prev) =>
          prev === 'Split' ? 'PiP' : prev === 'PiP' ? 'Circle' : 'Split',
        );
      }
      setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length);
      setActiveTakeIdx((v) => (v + 1) % LIBRARY_TAKES.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [dualAutoLoop, feedAutoLoop]);

  const visibleTakes =
    libraryFilter === 'All'
      ? LIBRARY_TAKES
      : LIBRARY_TAKES.filter((t) => t.badge === libraryFilter);

  return (
    <section
      id="features"
      className="mx-auto max-w-[1328px] scroll-mt-28 px-6 pb-22 lg:px-10"
    >
      <div className="mb-10 flex items-end justify-between gap-5">
        <div>
          <p className={`${micro} mb-4 text-[#a8a6a0]`}>
            01 / BUILT FOR THE WAY YOU CREATE
          </p>
          <h2 className="text-3xl font-medium tracking-[-0.05em] md:text-[42px]">
            Less setup. More making.
          </h2>
        </div>
        <p className="hidden max-w-62 text-sm leading-6 text-[#a8a6a0] md:block">
          A pocket-sized production studio.
        </p>
      </div>

      {/* Asymmetric Bento Grid: 7+5 over 5+7 */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Bento 01 (Wide Flagship — 7 cols): Dual-Ratio Capture */}
        <BentoCard
          className="lg:col-span-7"
          tag="01 · DUAL-RATIO CAPTURE"
          accent="FLAGSHIP ENGINE"
          featured
        >
          <div className="grid flex-1 items-center gap-6 md:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col justify-between gap-5">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[30px] md:leading-[1.12]">
                  Record Portrait &amp; Landscape.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#a8a6a0]">
                  Capture 9:16 vertical for Reels and Shorts alongside 16:9
                  widescreen for YouTube in one take—three clean files, zero
                  cropping compromise.
                </p>
              </div>

              <div className="space-y-3 border-t border-[#343431] pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-pressed={portraitPrimary}
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary(true);
                    }}
                    className={`${button} rounded-full px-3.5 font-mono text-[11px] ${portraitPrimary ? 'bg-[#f2efe9] font-semibold text-[#1a1a1a]' : 'border border-[#454540] bg-[#1a1a1a] text-[#bcbab4] hover:text-white'}`}
                  >
                    9:16 PORTRAIT
                  </button>
                  <button
                    type="button"
                    aria-pressed={!portraitPrimary}
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary(false);
                    }}
                    className={`${button} rounded-full px-3.5 font-mono text-[11px] ${!portraitPrimary ? 'bg-[#f2efe9] font-semibold text-[#1a1a1a]' : 'border border-[#454540] bg-[#1a1a1a] text-[#bcbab4] hover:text-white'}`}
                  >
                    16:9 LANDSCAPE
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#a8a6a0]">
                  <span>OUTPUT: 3 RAW FILES</span>
                  <button
                    type="button"
                    onClick={() => {
                      setDualAutoLoop(false);
                      setPortraitPrimary((v) => !v);
                    }}
                    className="cursor-pointer text-[#ff8790] hover:text-white"
                  >
                    SWAP ⇄
                  </button>
                </div>
              </div>
            </div>

            {/* Frameless 3:4 iPad Dual-Lens UI */}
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
                  onClick={() => {
                    setDualAutoLoop(false);
                    setPortraitPrimary(true);
                  }}
                  className={`relative h-[94px] w-[58px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                >
                  <Scene sizes="80px" className="brightness-95" />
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
                  onClick={() => {
                    setDualAutoLoop(false);
                    setPortraitPrimary(false);
                  }}
                  className={`relative h-[54px] w-[96px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${!portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
                >
                  <Scene sizes="120px" className="brightness-95" />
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

        {/* Bento 02 (Compact Tall — 5 cols): Front & Back Dual Mode */}
        <BentoCard
          className="lg:col-span-5"
          tag="02 · FRONT & BACK LENS"
        >
          <div className="relative mx-auto mb-5 flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#0e0f0e]">
            <div className="relative z-20 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-3.5 pb-2.5 pt-3">
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md">
                4K RES 60 FPS
              </span>
              <button
                type="button"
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
              {feedLayout === 'Split' ? (
                <div className="grid h-full grid-cols-2">
                  <div className="relative overflow-hidden border-r border-white/35">
                    {feedSwapped ? (
                      <Scene
                        sizes="200px"
                        className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                      />
                    ) : (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="200px" />
                    )}
                    <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? '⛰ Back' : '👤 Front'}
                    </span>
                  </div>
                  <div className="relative overflow-hidden">
                    {feedSwapped ? (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="200px" />
                    ) : (
                      <Scene
                        sizes="200px"
                        className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                      />
                    )}
                    <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? '👤 Front' : '⛰ Back'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative h-full w-full">
                  {feedSwapped ? (
                    <CreatorAvatar src="/images/creator-front.jpg" sizes="330px" />
                  ) : (
                    <Scene
                      sizes="330px"
                      className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                    />
                  )}
                  <div
                    className={`absolute bottom-3 right-3 overflow-hidden border-2 border-white/90 bg-[#2b2824] shadow-2xl transition-all duration-500 ${feedLayout === 'Circle' ? 'h-21 w-21 rounded-full' : 'h-24 w-18 rounded-2xl'}`}
                  >
                    {feedSwapped ? (
                      <Scene sizes="120px" className="brightness-95" />
                    ) : (
                      <CreatorAvatar src="/images/creator-pip.jpg" sizes="120px" />
                    )}
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-1.5 py-0.5 text-[8px] text-white">
                      {feedSwapped ? 'Back' : 'Front'}
                    </span>
                  </div>
                </div>
              )}

              <div className="absolute left-2.5 top-2.5 z-10 flex gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
                {(['Split', 'PiP', 'Circle'] as const).map((option) => (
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

          <h3 className="mb-1.5 text-xl font-medium tracking-[-0.035em] text-[#f2efe9]">
            Dual Mode Recording.
          </h3>
          <p className="text-sm leading-6 text-[#a8a6a0]">
            Capture front &amp; back cameras in sync. Switch between Split, PiP,
            and Circle layouts or swap lenses live.
          </p>
        </BentoCard>

        {/* Bento 03 (Compact Tall — 5 cols): Active Teleprompter */}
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
                4K RES 60 FPS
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
                <span>SCROLL TO READ</span>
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

          <h3 className="mb-1.5 text-xl font-medium tracking-[-0.035em] text-[#f2efe9]">
            Active Teleprompter.
          </h3>
          <p className="text-sm leading-6 text-[#a8a6a0]">
            Your script scrolls as you record. Keep eyes locked on the lens with
            live highlights and safe-zone framing guides.
          </p>
        </BentoCard>

        {/* Bento 04 (Wide Anchor — 7 cols): Organised Library */}
        <BentoCard
          className="lg:col-span-7"
          tag="04 · ORGANISED LIBRARY"
          accent="ZERO WATERMARKS"
        >
          <div className="grid flex-1 items-center gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between gap-5">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-[28px] md:leading-[1.14]">
                  Review, manage &amp; export.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#a8a6a0]">
                  Every recording automatically tagged by Dual, Single, or
                  Front/Back with resolution and timestamps—ready for instant
                  watermark-free sharing.
                </p>
              </div>

              <div className="space-y-3 border-t border-[#343431] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#a8a6a0]">
                  FILTER LIBRARY
                </p>
                <div
                  className="flex flex-wrap gap-1.5"
                  role="group"
                  aria-label="Filter saved recordings"
                >
                  {(['All', 'Dual', 'Single', 'Front/Back'] as const).map(
                    (filter) => {
                      const active = libraryFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setLibraryFilter(filter)}
                          className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'border border-[#3d3d3a] bg-[#1a1a1a] text-[#bcbab4] hover:text-white'}`}
                        >
                          {filter}
                        </button>
                      );
                    },
                  )}
                </div>
                <p className="font-mono text-[11px] text-[#a8a6a0]">
                  SHOWING {visibleTakes.length} OF {LIBRARY_TAKES.length} TAKES
                </p>
              </div>
            </div>

            {/* Frameless 3:4 iPad Saved Recordings UI */}
            <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[330px] flex-col overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#141413] p-3.5">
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

              <div className="mb-3 flex flex-wrap gap-1">
                {(['All', 'Dual', 'Single', 'Front/Back'] as const).map(
                  (filter) => {
                    const active = libraryFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setLibraryFilter(filter)}
                        className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${active ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'border border-white/10 bg-[#232323] text-[#bcbab4]'}`}
                      >
                        {filter}
                      </button>
                    );
                  },
                )}
              </div>

              <div className="grid flex-1 grid-cols-2 gap-2 overflow-hidden">
                {visibleTakes.slice(0, 4).map((take, idx) => {
                  const isHighlighted = idx === activeTakeIdx % visibleTakes.length;
                  return (
                    <div
                      key={take.id}
                      className={`flex flex-col overflow-hidden rounded-xl border bg-[#20201e] transition-all duration-500 ${isHighlighted ? 'border-[#e63946]/75 shadow-[0_0_18px_rgba(230,57,70,0.16)]' : 'border-white/10'}`}
                    >
                      <div className="relative flex-1 overflow-hidden">
                        <Scene
                          sizes="160px"
                          className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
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
      </div>
    </section>
  );
}

function BentoCard({
  tag,
  accent,
  featured = false,
  className = '',
  children,
}: {
  tag: string;
  accent?: string;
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
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#232323] p-6 transition-[border-color,box-shadow] duration-500 hover:shadow-[0_24px_60px_#0005] ${featured ? 'border-[#4a4842] hover:border-[#8c877c]' : 'border-[#363634] hover:border-[#777268]'} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),#f2efe90b,transparent)]"
      />
      <div
        className={`${micro} relative mb-5 flex items-center justify-between gap-2 text-[#a8a6a0]`}
      >
        <span>{tag}</span>
        <div className="flex items-center gap-2">
          {accent && (
            <span className="rounded-full bg-[#e63946]/12 px-2.5 py-0.5 text-[10px] text-[#ff8790]">
              {accent}
            </span>
          )}
          <span className="transition-transform duration-500 group-hover:rotate-90 group-hover:text-[#e63946]">
            +
          </span>
        </div>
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
      sizes={sizes}
      className="object-cover object-top"
      aria-hidden="true"
    />
  );
}
