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

  // Subtle looping animations demonstrating each use case (respects reduced motion)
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

      <div className="grid gap-6 md:grid-cols-2">
        {/* Card 01: Record Portrait / Landscape (Frameless 3:4 iPad UI) */}
        <FeatureCard
          tag="DUAL-RATIO CAPTURE"
          title="Record Portrait / Landscape."
          description="Capture 9:16 vertical and 16:9 widescreen simultaneously in one take—ready for Reels, Shorts, and YouTube."
        >
          <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#0e0f0e]">
            <Scene
              sizes="(max-width: 768px) 92vw, 390px"
              className="brightness-[0.88] saturate-[0.95] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />

            {/* 3x3 Camera Grid */}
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

            {/* Top App HUD */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                4K RES 60 FPS
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                0:00
                <span className="h-1 w-6 rounded-full bg-white/80" />
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-[#d6d2c9] backdrop-blur-md">
                3 FILES
              </span>
            </div>

            {/* Floating 9:16 & 16:9 Looping Preview Cards */}
            <div className="relative z-10 mr-4 flex flex-col items-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDualAutoLoop(false);
                  setPortraitPrimary(true);
                }}
                className={`relative h-[108px] w-[66px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
              >
                <Scene sizes="90px" className="brightness-95" />
                <span className="absolute inset-x-1 bottom-1 rounded bg-black/75 py-0.5 text-center font-mono text-[9px] text-white">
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
                className={`mr-7 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/65 text-xs text-white backdrop-blur-md transition-transform duration-500 ${portraitPrimary ? 'rotate-0' : 'rotate-180'}`}
              >
                ⇄
              </button>

              <button
                type="button"
                onClick={() => {
                  setDualAutoLoop(false);
                  setPortraitPrimary(false);
                }}
                className={`relative h-[62px] w-[110px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-500 ${!portraitPrimary ? 'scale-[1.05] border-white ring-2 ring-[#e63946]/70' : 'border-white/65 opacity-80 hover:opacity-100'}`}
              >
                <Scene sizes="130px" className="brightness-95" />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/75 px-2 py-0.5 font-mono text-[9px] text-white">
                  16:9
                </span>
              </button>
            </div>

            {/* Bottom Cameon Camera Deck */}
            <div className="relative z-10 bg-black/55 px-4 pb-3.5 pt-3 backdrop-blur-md">
              <div className="mb-2.5 flex items-center justify-center gap-6">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[10px] text-white">
                  1×
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white">
                  <span className="h-8 w-8 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/75">
                  <span className="h-5 w-5 rounded-full bg-white" />
                </span>
              </div>
              <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716]/90 p-1">
                <span className="rounded-full bg-[#f2efe9] px-2.5 py-0.5 text-[10px] font-semibold text-[#1a1a1a]">
                  Dual Lens
                </span>
                <span className="px-2 py-0.5 text-[10px] text-[#bcbab4]">
                  Single Lens
                </span>
                <span className="px-2 py-0.5 text-[10px] text-[#bcbab4]">
                  Front/Back
                </span>
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Card 02: Dual Mode Recording (Frameless 3:4 iPad UI matching reference) */}
        <FeatureCard
          tag="FRONT & BACK LENS"
          title="Dual Mode Recording."
          description="Capture front and back cameras at once. Switch smoothly between split-screen and swappable PiP layouts."
        >
          <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#0e0f0e]">
            {/* Top HUD Bar */}
            <div className="relative z-20 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-4 pb-3 pt-3.5">
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                4K RES 60 FPS
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                0:00
                <span className="h-1 w-6 rounded-full bg-[#e63946]" />
              </span>
              <button
                type="button"
                onClick={() => {
                  setFeedAutoLoop(false);
                  setFeedSwapped((v) => !v);
                }}
                className="cursor-pointer rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-[#f2efe9] backdrop-blur-md hover:bg-black/80"
              >
                SWAP ↻
              </button>
            </div>

            {/* Main Dual-Camera Stage (Split / PiP / Circle loop) */}
            <div className="relative flex-1 overflow-hidden">
              {feedLayout === 'Split' ? (
                <div className="grid h-full grid-cols-2">
                  <div className="relative overflow-hidden border-r border-white/35">
                    {feedSwapped ? (
                      <Scene
                        sizes="220px"
                        className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                      />
                    ) : (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="220px" />
                    )}
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? '⛰ Back' : '👤 Front'}
                    </span>
                  </div>
                  <div className="relative overflow-hidden">
                    {feedSwapped ? (
                      <CreatorAvatar src="/images/creator-front.jpg" sizes="220px" />
                    ) : (
                      <Scene
                        sizes="220px"
                        className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                      />
                    )}
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
                      {feedSwapped ? '👤 Front' : '⛰ Back'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative h-full w-full">
                  {feedSwapped ? (
                    <CreatorAvatar src="/images/creator-front.jpg" sizes="390px" />
                  ) : (
                    <Scene
                      sizes="390px"
                      className="brightness-[0.9] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                    />
                  )}
                  <div
                    className={`absolute bottom-3 right-3 overflow-hidden border-2 border-white/90 bg-[#2b2824] shadow-2xl transition-all duration-500 ${feedLayout === 'Circle' ? 'h-24 w-24 rounded-full' : 'h-28 w-21 rounded-2xl'}`}
                  >
                    {feedSwapped ? (
                      <Scene sizes="140px" className="brightness-95" />
                    ) : (
                      <CreatorAvatar src="/images/creator-pip.jpg" sizes="120px" />
                    )}
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-2 py-0.5 text-[8px] text-white">
                      {feedSwapped ? 'Back' : 'Front'}
                    </span>
                  </div>
                </div>
              )}

              {/* Quick Layout Selector Overlay */}
              <div className="absolute left-3 top-3 z-10 flex gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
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

            {/* Bottom Cameon Camera Deck */}
            <div className="relative z-20 bg-[#0d0e0d] px-4 pb-3.5 pt-3">
              <div className="mb-2.5 flex items-center justify-center gap-6">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-[10px] text-white">
                  1×
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white">
                  <span className="h-8 w-8 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.2s_ease-in-out_infinite]" />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/75">
                  <span className="h-5 w-5 rounded-full bg-white" />
                </span>
              </div>
              <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#171716] p-1">
                <span className="px-2 py-0.5 text-[10px] text-[#bcbab4]">
                  Dual Lens
                </span>
                <span className="px-2 py-0.5 text-[10px] text-[#bcbab4]">
                  Single Lens
                </span>
                <span className="rounded-full bg-[#f2efe9] px-2.5 py-0.5 text-[10px] font-semibold text-[#1a1a1a]">
                  Front/Back
                </span>
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Card 03: Active Teleprompter (Frameless 3:4 iPad UI) */}
        <FeatureCard
          tag="VOICE-TRACKED TELEPROMPTER"
          title="Active Teleprompter."
          description="Your script scrolls as you record. Keep eyes locked on the lens with live line highlights and safe-zone guides."
        >
          <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#181512]">
            {/* Studio Presenter Backdrop */}
            <div className="pointer-events-none absolute inset-0 opacity-75">
              <CreatorAvatar src="/images/creator-studio.jpg" sizes="390px" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80" />

            {safeZones && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-7 inset-y-12 border-x border-dashed border-[#e63946]/75"
              />
            )}

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                4K RES 60 FPS
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                VOICE SYNC
              </span>
            </div>

            {/* Frosted Teleprompter Floating Window */}
            <div className="relative z-10 mx-4 rounded-2xl border border-white/15 bg-[#221e1a]/90 p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#d6d2c9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                  TELEPROMPTER
                </span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  {[0, 120, 240, 90, 180].map((delay, i) => (
                    <span
                      key={i}
                      style={{ animationDelay: `${delay}ms` }}
                      className="inline-block h-3 w-[2px] origin-bottom rounded-full bg-[#c4c0b8] motion-safe:animate-[wave-bar_1s_ease-in-out_infinite]"
                    />
                  ))}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length)
                }
                className="w-full cursor-pointer text-left text-sm leading-6 text-[#e8e4dc]"
              >
                <span>{PROMPTER_LINES[prompterCue].before} </span>
                <span className="mt-1 inline-block rounded-md bg-[#f2efe9] px-2 py-0.5 font-semibold text-[#1a1a1a] transition-all duration-300">
                  {PROMPTER_LINES[prompterCue].highlight}
                </span>
              </button>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#a8a6a0]">
                <span>CUE 0{prompterCue + 1} / 03</span>
                <span>SCROLL TO READ</span>
              </div>
            </div>

            {/* Bottom Controls + Safe Zone Toggle */}
            <div className="relative z-10 flex items-center justify-between px-4 pb-3.5">
              <button
                type="button"
                onClick={() => setSafeZones((v) => !v)}
                aria-pressed={safeZones}
                className={`${button} flex items-center gap-2 rounded-full border border-[#3d3d3a] bg-[#232323]/90 px-3 py-1 font-mono text-[10px] text-[#c4c0b8] backdrop-blur-md`}
              >
                <span
                  className={`flex h-4 w-7 items-center rounded-full px-0.5 ${safeZones ? 'justify-end bg-[#e63946]' : 'bg-[#555]'}`}
                >
                  <span className="h-3 w-3 rounded-full bg-white" />
                </span>
                SAFE ZONES {safeZones ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={() =>
                  setPrompterCue((v) => (v + 1) % PROMPTER_LINES.length)
                }
                className="cursor-pointer rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] text-[#f2efe9] backdrop-blur-md hover:border-[#777268]"
              >
                NEXT LINE →
              </button>
            </div>
          </div>
        </FeatureCard>

        {/* Card 04: Organised Library (Frameless 3:4 iPad UI) */}
        <FeatureCard
          tag="ORGANISED LIBRARY"
          title="Review, manage & export."
          description="Every take neatly grouped by Dual, Single, or Front/Back with resolution tags—ready for clean watermark-free export."
        >
          <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[390px] flex-col overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#141413] p-4">
            {/* App Saved Recordings Header */}
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-xs text-[#bcbab4]">
                ‹
              </span>
              <span className="text-sm font-semibold tracking-tight text-[#f2efe9]">
                Saved Recordings
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-[11px] text-[#bcbab4]">
                ⚙
              </span>
            </div>

            {/* Filter Pills */}
            <div
              className="mb-3.5 flex flex-wrap gap-1.5"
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
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${active ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'border border-white/10 bg-[#232323] text-[#bcbab4] hover:text-white'}`}
                    >
                      {filter}
                    </button>
                  );
                },
              )}
            </div>

            {/* 2x2 Saved Takes Grid with Subtle Loop Highlight */}
            <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-hidden">
              {visibleTakes.slice(0, 4).map((take, idx) => {
                const isHighlighted = idx === activeTakeIdx % visibleTakes.length;
                return (
                  <div
                    key={take.id}
                    className={`flex flex-col overflow-hidden rounded-xl border bg-[#20201e] transition-all duration-500 ${isHighlighted ? 'border-[#e63946]/75 shadow-[0_0_20px_rgba(230,57,70,0.14)]' : 'border-white/10'}`}
                  >
                    <div className="relative flex-1 overflow-hidden">
                      <Scene
                        sizes="180px"
                        className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
                      />
                      {take.kind === 'split' && (
                        <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/40 bg-[#2a2723]">
                          <CreatorAvatar src="/images/creator-pip.jpg" sizes="100px" />
                        </div>
                      )}
                      {(take.kind === 'pip' || take.kind === 'pip-warm') && (
                        <div className="absolute right-2 top-2 h-9 w-9 overflow-hidden rounded-lg border border-white/75 bg-[#2a2723]">
                          <CreatorAvatar
                            src={
                              take.kind === 'pip'
                                ? '/images/creator-pip.jpg'
                                : '/images/creator-front.jpg'
                            }
                            sizes="64px"
                          />
                        </div>
                      )}
                      <span className="absolute left-2 top-2 rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-semibold text-white">
                        {take.badge}
                      </span>
                      <span className="absolute bottom-2 left-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9px] text-white">
                        {take.duration}
                      </span>
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="text-[11px] font-semibold text-[#f2efe9]">
                        {take.id}
                      </p>
                      <p className="truncate font-mono text-[9px] text-[#a8a6a0]">
                        {take.meta}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FeatureCard>
      </div>
    </section>
  );
}

function FeatureCard({
  tag,
  title,
  description,
  children,
}: {
  tag: string;
  title: string;
  description: string;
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
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#363634] bg-[#232323] p-6 transition-[border-color,box-shadow] duration-500 hover:border-[#777268] hover:shadow-[0_20px_50px_#0004]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(340px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),#f2efe90a,transparent)]"
      />
      <div
        className={`${micro} relative mb-5 flex justify-between gap-2 text-[#a8a6a0]`}
      >
        <span>{tag}</span>
        <span className="transition-transform duration-500 group-hover:rotate-90 group-hover:text-[#e63946]">
          +
        </span>
      </div>
      <div className="relative mb-6 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 motion-reduce:transform-none">
        {children}
      </div>
      <h3 className="mb-2 text-xl font-medium tracking-[-0.035em] text-[#f2efe9]">
        {title}
      </h3>
      <p className="text-sm leading-6 text-[#a8a6a0]">{description}</p>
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
