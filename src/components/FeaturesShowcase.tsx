'use client';

import { useState } from 'react';
import { Scene } from './Scene';

const micro = 'font-mono text-xs uppercase tracking-[0.13em]';
const button =
  'min-h-11 transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] cursor-pointer';

type LibraryFilter = 'All' | 'Dual' | 'Single' | 'Front/Back';
type FeedLayout = 'PiP' | 'Circle' | 'Split' | 'Dual';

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
  const [feedLayout, setFeedLayout] = useState<FeedLayout>('PiP');
  const [feedSwapped, setFeedSwapped] = useState(false);
  const [safeZones, setSafeZones] = useState(true);
  const [prompterCue, setPrompterCue] = useState(0);
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('All');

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

      <div className="grid gap-5 md:grid-cols-2">
        {/* Card 01: Record Portrait / Landscape */}
        <FeatureCard
          tag="DUAL-RATIO CAPTURE"
          title="Record Portrait / Landscape."
          description="Capture 9:16 vertical and 16:9 widescreen simultaneously in one take—ready for Reels, Shorts, and YouTube."
        >
          <div className="relative h-64 overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#121312]">
            <Scene
              sizes="(max-width: 768px) 100vw, 560px"
              className="brightness-[0.86] saturate-[0.95]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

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

            {/* Top HUD Pills */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                4K RES 60 FPS
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
                0:00
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-[#d6d2c9] backdrop-blur-md">
                DUAL LENS
              </span>
            </div>

            {/* Floating 9:16 & 16:9 Previews */}
            <div className="relative z-10 mr-4 mt-4 flex flex-col items-end gap-1.5">
              <button
                type="button"
                onClick={() => setPortraitPrimary(true)}
                className={`relative h-[86px] w-[54px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-xl transition-all ${portraitPrimary ? 'border-white ring-2 ring-[#e63946]/50' : 'border-white/70 opacity-85 hover:opacity-100'}`}
              >
                <Scene sizes="80px" className="brightness-95" />
                <span className="absolute inset-x-1 bottom-1 rounded bg-black/75 py-0.5 text-center font-mono text-[9px] text-white">
                  9:16
                </span>
              </button>

              <button
                type="button"
                aria-label="Swap portrait and landscape preview"
                onClick={() => setPortraitPrimary((v) => !v)}
                className="mr-6 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/65 text-xs text-white backdrop-blur-md transition-transform hover:scale-110"
              >
                ⇄
              </button>

              <button
                type="button"
                onClick={() => setPortraitPrimary(false)}
                className={`relative h-[50px] w-[90px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-xl transition-all ${!portraitPrimary ? 'border-white ring-2 ring-[#e63946]/50' : 'border-white/70 opacity-85 hover:opacity-100'}`}
              >
                <Scene sizes="110px" className="brightness-95" />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9px] text-white">
                  16:9
                </span>
              </button>
            </div>

            <span className="absolute bottom-3 left-4 z-10 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-[#f2efe9] backdrop-blur-md">
              {portraitPrimary ? 'PRIMARY: 9:16 VERTICAL' : 'PRIMARY: 16:9 WIDESCREEN'} · 3 CLEAN FILES
            </span>
          </div>
        </FeatureCard>

        {/* Card 02: Swap Camera Feeds */}
        <FeatureCard
          tag="FRONT & BACK LENS"
          title="Swap Camera Feeds."
          description="Record what you see and how you react in sync. Swap lenses with a tap or move the PiP across layouts."
        >
          <div className="relative h-64 overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#141514]">
            {feedSwapped ? (
              <div className="absolute inset-0 bg-gradient-to-b from-[#453f37] via-[#2b2723] to-[#171614]">
                <HikerPortrait variant="woman" />
              </div>
            ) : (
              <Scene
                sizes="(max-width: 768px) 100vw, 560px"
                className="brightness-[0.86] saturate-[0.9]"
              />
            )}

            {feedLayout === 'Split' && (
              <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-white/50 bg-[#2a2723]">
                {feedSwapped ? (
                  <Scene sizes="280px" className="brightness-90" />
                ) : (
                  <HikerPortrait variant="man" />
                )}
              </div>
            )}

            {feedLayout === 'Dual' && (
              <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-t border-white/50 bg-[#2a2723]">
                {feedSwapped ? (
                  <Scene sizes="360px" className="brightness-90" />
                ) : (
                  <HikerPortrait variant="man" />
                )}
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />

            {/* Top Recording Pill */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                1:42
                <span className="h-1 w-6 rounded-full bg-[#e63946]" />
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-[#f2efe9] backdrop-blur-md">
                FRONT / BACK
              </span>
            </div>

            {/* Right Vertical Layout Rail */}
            <div className="absolute right-3 top-14 z-10 flex flex-col gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
              {(
                [
                  { id: 'Split', icon: '◫' },
                  { id: 'PiP', icon: '▢' },
                  { id: 'Circle', icon: '○' },
                  { id: 'Dual', icon: '═' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${item.id} camera layout`}
                  onClick={() => setFeedLayout(item.id)}
                  className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[11px] transition-colors ${feedLayout === item.id ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-white/80 hover:bg-white/15'}`}
                >
                  {item.icon}
                </button>
              ))}
            </div>

            {/* PiP / Circle Overlay Window with Swap Button */}
            {(feedLayout === 'PiP' || feedLayout === 'Circle') && (
              <div
                className={`absolute bottom-11 right-12 z-10 transition-all duration-300 ${feedLayout === 'Circle' ? 'h-24 w-24' : 'h-28 w-21'}`}
              >
                <div
                  className={`h-full w-full overflow-hidden border-2 border-white/90 bg-[#2b2824] shadow-2xl ${feedLayout === 'Circle' ? 'rounded-full' : 'rounded-2xl'}`}
                >
                  {feedSwapped ? (
                    <Scene sizes="140px" className="brightness-95" />
                  ) : (
                    <HikerPortrait variant="man" />
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Swap front and back feeds"
                  onClick={() => setFeedSwapped((v) => !v)}
                  className="absolute -left-3 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-xs font-bold text-[#1a1a1a] shadow-lg transition-transform hover:scale-110"
                >
                  ↻
                </button>
              </div>
            )}

            {/* Bottom Interactive Mode Controls */}
            <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between">
              <div className="flex gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
                {(['PiP', 'Circle', 'Split', 'Dual'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFeedLayout(option)}
                    aria-pressed={feedLayout === option}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors ${feedLayout === option ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-[#c2beb6] hover:text-white'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setFeedSwapped((v) => !v)}
                className="cursor-pointer rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md hover:bg-black/85"
              >
                SWAP ↻
              </button>
            </div>
          </div>
        </FeatureCard>

        {/* Card 03: Active Teleprompter */}
        <FeatureCard
          tag="VOICE-TRACKED TELEPROMPTER"
          title="Active Teleprompter."
          description="Your script scrolls as you record. Keep eyes locked on the lens with live line highlights and safe-zone guides."
        >
          <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#1a1714] p-4">
            {/* Warm ambient studio backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(231,193,154,0.16),transparent_48%),radial-gradient(circle_at_85%_30%,rgba(230,57,70,0.12),transparent_45%)]"
            />
            {safeZones && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 inset-y-3 border-x border-dashed border-[#e63946]/70"
              />
            )}

            {/* Frosted Teleprompter Floating Window */}
            <div className="relative z-10 mx-auto w-full max-w-[360px] rounded-2xl border border-white/15 bg-[#26221e]/90 p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#d6d2c9]">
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
                className="w-full cursor-pointer text-left text-sm leading-6 text-[#e8e4dc]"
              >
                <span>{PROMPTER_LINES[prompterCue].before} </span>
                <span className="mt-1 inline-block rounded-md bg-[#f2efe9] px-2 py-0.5 font-semibold text-[#1a1a1a]">
                  {PROMPTER_LINES[prompterCue].highlight}
                </span>
              </button>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#a8a6a0]">
                <span>VOICE SYNC</span>
                <span>SCROLL TO READ</span>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setSafeZones((v) => !v)}
                aria-pressed={safeZones}
                className={`${button} flex items-center gap-2 rounded-full border border-[#3d3d3a] bg-[#232323] px-3 py-1 font-mono text-[11px] text-[#c4c0b8]`}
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
                className="cursor-pointer rounded-full border border-[#3d3d3a] bg-[#232323] px-3 py-1 font-mono text-[11px] text-[#f2efe9] hover:border-[#777268]"
              >
                NEXT LINE →
              </button>
            </div>
          </div>
        </FeatureCard>

        {/* Card 04: Organised Library */}
        <FeatureCard
          tag="ORGANISED LIBRARY"
          title="Review, manage & export."
          description="Every take neatly grouped by Dual, Single, or Front/Back with resolution tags—ready for clean watermark-free export."
        >
          <div className="relative flex h-64 flex-col overflow-hidden rounded-2xl border border-[#3d3d3a] bg-[#141413] p-3.5">
            {/* App Saved Recordings Header */}
            <div className="mb-2.5 flex items-center justify-between">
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

            {/* Filter Pills */}
            <div
              className="mb-3 flex flex-wrap gap-1.5"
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
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${active ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'border border-white/10 bg-[#232323] text-[#bcbab4] hover:text-white'}`}
                    >
                      {filter}
                    </button>
                  );
                },
              )}
            </div>

            {/* 2x2 Saved Takes Grid */}
            <div className="grid flex-1 grid-cols-2 gap-2 overflow-hidden">
              {visibleTakes.slice(0, 4).map((take) => (
                <div
                  key={take.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#20201e]"
                >
                  <div className="relative flex-1 overflow-hidden">
                    <Scene
                      sizes="180px"
                      className={`${take.kind === 'pip-warm' ? 'brightness-90 saturate-110' : 'brightness-75 saturate-90'}`}
                    />
                    {take.kind === 'split' && (
                      <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/40 bg-[#2a2723]">
                        <HikerPortrait variant="man" />
                      </div>
                    )}
                    {(take.kind === 'pip' || take.kind === 'pip-warm') && (
                      <div className="absolute right-1.5 top-1.5 h-8 w-8 overflow-hidden rounded-md border border-white/75 bg-[#2a2723]">
                        <HikerPortrait
                          variant={take.kind === 'pip' ? 'man' : 'woman'}
                        />
                      </div>
                    )}
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-black/75 px-1.5 py-0.5 text-[8px] font-semibold text-white">
                      {take.badge}
                    </span>
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] text-white">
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
              ))}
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

function HikerPortrait({ variant }: { variant: 'man' | 'woman' }) {
  return (
    <svg
      viewBox="0 0 120 140"
      className="h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={variant === 'woman' ? '#7a8280' : '#6c7775'}
          />
          <stop
            offset="65%"
            stopColor={variant === 'woman' ? '#d4a679' : '#c09c79'}
          />
          <stop offset="100%" stopColor="#322e2a" />
        </linearGradient>
      </defs>
      <rect width="120" height="140" fill={`url(#bg-${variant})`} />
      <circle cx="60" cy="54" r="19" fill="#d9b091" />
      {variant === 'woman' ? (
        <path
          d="M36 62c0-20 10-32 24-32s24 12 24 32c-5-8-14-12-24-12s-19 4-24 12Z"
          fill="#26201d"
        />
      ) : (
        <path
          d="M41 49c2-13 11-20 20-20 11 0 18 8 19 20-6-4-12-6-19-5-7 0-13 2-20 5Z"
          fill="#1f1d1b"
        />
      )}
      <path
        d="M18 140c4-31 20-45 42-45s38 14 42 45H18Z"
        fill={variant === 'woman' ? '#8c4e32' : '#4a4f4a'}
      />
    </svg>
  );
}
