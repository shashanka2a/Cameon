'use client';

import { useEffect, useRef, useState } from 'react';
import { Scene } from './Scene';

type CameraTab = 'Dual Lens' | 'Single Lens' | 'Front/Back';
type PipStyle = 'split' | 'pip' | 'circle' | 'dual';

const PROMPTER_CUES = [
  {
    before: "Hi, I'm reviewing the new camera app — it's simple, powerful, and",
    highlight: 'perfect for creators.',
  },
  {
    before: 'Shoot 9:16 for Reels and 16:9 for YouTube at the exact same time —',
    highlight: 'all in one take.',
  },
  {
    before: 'Swap front and back lenses live, keep your eyes on the lens, and',
    highlight: 'export zero watermarks.',
  },
] as const;

export function HeroPhoneMockup() {
  const [activeTab, setActiveTab] = useState<CameraTab>('Dual Lens');
  const [pipStyle, setPipStyle] = useState<PipStyle>('pip');
  const [swappedFeeds, setSwappedFeeds] = useState(false);
  const [primaryFormat, setPrimaryFormat] = useState<'9:16' | '16:9'>('9:16');
  const [showPrompter, setShowPrompter] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);
  const [micMuted, setMicMuted] = useState(true);
  const [fps4k, setFps4k] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<'1×' | '1.5×' | '2×'>('1×');
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [focusPoint, setFocusPoint] = useState({ x: 50, y: 46 });
  const [focusTick, setFocusTick] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  const timecode = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`;
  const isTeleprompterOpen = activeTab === 'Single Lens' || showPrompter;

  const handleTabChange = (tab: CameraTab) => {
    setActiveTab(tab);
    if (tab === 'Single Lens') {
      setShowPrompter(true);
    } else if (tab === 'Dual Lens' || tab === 'Front/Back') {
      setShowPrompter(false);
    }
  };

  return (
    <div className="relative flex min-w-0 flex-col items-center pb-4 pt-2 [perspective:1400px]">
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 inset-y-4 bg-[radial-gradient(#56534b_0.75px,transparent_0.75px)] bg-[length:15px_15px] [mask-image:radial-gradient(ellipse,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e63946]/10 blur-3xl"
      />

      {/* Titanium Phone Chassis */}
      <div
        ref={phoneRef}
        onPointerMove={(event) => {
          if (
            event.pointerType !== 'mouse' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ) {
            return;
          }
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.transform = `rotateX(${-(event.clientY - rect.top - rect.height / 2) / 110}deg) rotateY(${(event.clientX - rect.left - rect.width / 2) / 110}deg)`;
        }}
        onPointerLeave={() => {
          if (phoneRef.current) phoneRef.current.style.transform = '';
        }}
        className="relative w-full max-w-[334px] rounded-[48px] border-[2.5px] border-[#9d988c]/55 bg-[#121211] p-2.5 shadow-[0_34px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.28)] transition-transform duration-500 ease-out will-change-transform sm:max-w-[348px]"
      >
        {/* Hardware side buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[4px] top-28 h-9 w-[3px] rounded-l bg-[#6b685f]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[4px] top-40 h-9 w-[3px] rounded-l bg-[#6b685f]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[4px] top-32 h-14 w-[3px] rounded-r bg-[#6b685f]"
        />

        {/* Phone Screen */}
        <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[39px] border border-white/10 bg-[#0d0e0d]">
          {/* Background Camera Feed */}
          {activeTab === 'Front/Back' && swappedFeeds ? (
            <div className="absolute inset-0 bg-gradient-to-b from-[#3d3933] via-[#272420] to-[#171614]">
              <CreatorPortraitScene />
            </div>
          ) : (
            <Scene
              priority
              sizes="(max-width: 640px) 340px, 380px"
              className={`transition-transform duration-700 ${zoomLevel === '1.5×' ? 'scale-110' : zoomLevel === '2×' ? 'scale-125' : 'motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]'} ${activeTab === 'Single Lens' ? 'brightness-[0.82]' : 'brightness-[0.9] saturate-[0.95]'}`}
            />
          )}

          {/* Split Screen Secondary Feed */}
          {activeTab === 'Front/Back' && pipStyle === 'split' && (
            <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-t border-white/40 bg-gradient-to-b from-[#2f2d2a] to-[#191816]">
              {swappedFeeds ? (
                <Scene
                  sizes="340px"
                  className="brightness-[0.85] saturate-[0.9]"
                />
              ) : (
                <CreatorPortraitScene />
              )}
            </div>
          )}

          {/* Subtle gradient scrims */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/65" />

          {/* 3x3 Rule-of-Thirds Grid Lines */}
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

          {/* Tap-to-focus interactive surface */}
          <button
            type="button"
            aria-label="Tap viewfinder to set camera focus point"
            onClick={(event) => {
              const parent = event.currentTarget.parentElement;
              if (!parent) return;
              const rect = parent.getBoundingClientRect();
              setFocusPoint({
                x: Math.max(
                  14,
                  Math.min(86, ((event.clientX - rect.left) / rect.width) * 100),
                ),
                y: Math.max(
                  18,
                  Math.min(78, ((event.clientY - rect.top) / rect.height) * 100),
                ),
              });
              setFocusTick((v) => v + 1);
            }}
            className="absolute inset-x-0 bottom-28 top-24 z-10 cursor-crosshair focus-visible:outline-none"
          />

          {/* iOS Status Bar + Dynamic Island */}
          <div className="pointer-events-none relative z-20 flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-white">
            <span>5:15</span>
            <div className="h-[22px] w-[86px] rounded-full bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
            <div className="flex items-center gap-1.5">
              <span className="flex items-end gap-[1.5px]">
                <span className="h-1 w-[2px] rounded-full bg-white" />
                <span className="h-1.5 w-[2px] rounded-full bg-white" />
                <span className="h-2 w-[2px] rounded-full bg-white" />
                <span className="h-2.5 w-[2px] rounded-full bg-white" />
              </span>
              <span className="rounded-[4px] border border-white/60 px-1 py-[0.5px] text-[8px] font-bold leading-none">
                74
              </span>
            </div>
          </div>

          {/* Top Cameon App HUD Pills */}
          <div className="relative z-20 mt-2.5 flex items-center justify-between gap-1.5 px-3">
            <button
              type="button"
              onClick={() => setFps4k((v) => !v)}
              className="cursor-pointer rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.06em] text-white backdrop-blur-md transition-colors hover:bg-black/75"
            >
              {fps4k ? '4K RES 60 FPS' : '1080P 30 FPS'}
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 backdrop-blur-md">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[#e63946] ${recording ? 'motion-safe:animate-pulse' : ''}`}
              />
              <span className="font-mono text-[10px] tabular-nums text-white">
                {timecode}
              </span>
              <span className="h-1 w-6 overflow-hidden rounded-full bg-white/25">
                <span
                  className={`block h-full rounded-full transition-all duration-300 ${recording ? 'w-4/5 bg-[#e63946]' : 'w-1/2 bg-white'}`}
                />
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/55 p-1 backdrop-blur-md">
              <button
                type="button"
                aria-label={micMuted ? 'Unmute microphone' : 'Mute microphone'}
                onClick={() => setMicMuted((v) => !v)}
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M8 2.5a2 2 0 0 1 2 2v3a2 2 0 1 1-4 0v-3a2 2 0 0 1 2-2Z" />
                  <path d="M4.5 7.5a3.5 3.5 0 0 0 7 0M8 11v2.5" />
                  {micMuted && <path d="m2.5 2.5 11 11" stroke="#e63946" />}
                </svg>
              </button>
              <button
                type="button"
                aria-label="Toggle active teleprompter"
                onClick={() => setShowPrompter((v) => !v)}
                className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-colors ${isTeleprompterOpen ? 'bg-white text-[#1a1a1a]' : 'text-white/85 hover:bg-white/15'}`}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <rect x="3" y="2.5" width="10" height="11" rx="1.5" />
                  <path d="M5.5 6h5M5.5 8.5h5M5.5 11h3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Active Teleprompter Card (Single Lens or toggled) */}
          {isTeleprompterOpen && (
            <div className="relative z-20 mx-3.5 mt-4 rounded-2xl border border-white/15 bg-[#1b1916]/85 p-3 shadow-2xl backdrop-blur-xl">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-[#d6d2c9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
                  TELEPROMPTER
                </span>
                <span className="h-1 w-6 rounded-full bg-white/30" />
                <button
                  type="button"
                  aria-label="Close teleprompter"
                  onClick={() => {
                    setShowPrompter(false);
                    if (activeTab === 'Single Lens') setActiveTab('Dual Lens');
                  }}
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[10px] text-white/80 hover:bg-white/20"
                >
                  ×
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCueIndex((v) => (v + 1) % PROMPTER_CUES.length)
                }
                className="w-full cursor-pointer text-left text-[12px] leading-[1.45] text-white/90"
              >
                <span>{PROMPTER_CUES[cueIndex].before} </span>
                <span className="mt-1 inline-block rounded-md bg-[#f2efe9] px-1.5 py-0.5 font-semibold text-[#1a1a1a]">
                  {PROMPTER_CUES[cueIndex].highlight}
                </span>
              </button>
              <div className="mt-2.5 flex items-center justify-between text-[9px] text-white/60">
                <span>✎</span>
                <span className="font-mono tracking-[0.06em]">
                  Tap line to advance
                </span>
                <span>⤢</span>
              </div>
            </div>
          )}

          {/* Dual Lens Floating 9:16 + 16:9 Format Cards */}
          {activeTab === 'Dual Lens' && !isTeleprompterOpen && (
            <div className="relative z-20 mr-3.5 mt-20 flex flex-col items-end gap-1.5">
              <button
                type="button"
                onClick={() => setPrimaryFormat('9:16')}
                aria-label="Preview 9:16 vertical format"
                className={`group relative h-[96px] w-[58px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-xl transition-all ${primaryFormat === '9:16' ? 'border-white ring-2 ring-[#e63946]/50' : 'border-white/75 opacity-90 hover:opacity-100'}`}
              >
                <Scene sizes="80px" className="brightness-95" />
                <span className="absolute inset-x-1 bottom-1 flex items-center justify-center gap-1 rounded bg-black/70 py-0.5 font-mono text-[8px] text-white">
                  9:16
                </span>
              </button>

              <button
                type="button"
                aria-label="Swap portrait and landscape priority"
                onClick={() =>
                  setPrimaryFormat((p) => (p === '9:16' ? '16:9' : '9:16'))
                }
                className="mr-6 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white/90 backdrop-blur-md transition-transform hover:scale-110"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 4c2.5-1.5 5.5 0 6 3m0 0-1.5-1m1.5 1 1-1.5M11 12c-2.5 1.5-5.5 0-6-3m0 0 1.5 1M5 9l-1 1.5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setPrimaryFormat('16:9')}
                aria-label="Preview 16:9 horizontal format"
                className={`relative h-[54px] w-[96px] cursor-pointer overflow-hidden rounded-xl border-2 shadow-xl transition-all ${primaryFormat === '16:9' ? 'border-white ring-2 ring-[#e63946]/50' : 'border-white/75 opacity-90 hover:opacity-100'}`}
              >
                <Scene sizes="110px" className="brightness-95" />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[8px] text-white">
                  16:9
                </span>
              </button>
            </div>
          )}

          {/* Front/Back Mode: Side Layout Rail + Swappable PiP */}
          {activeTab === 'Front/Back' && (
            <>
              <div className="absolute right-3 top-36 z-20 flex flex-col gap-1.5 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
                {(
                  [
                    { id: 'split', label: 'Split', icon: '═' },
                    { id: 'pip', label: 'PiP', icon: '▢' },
                    { id: 'circle', label: 'Circle', icon: '○' },
                    { id: 'dual', label: 'Dual', icon: '◫' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${item.label} layout`}
                    onClick={() => setPipStyle(item.id)}
                    className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[11px] transition-colors ${pipStyle === item.id ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-white/80 hover:bg-white/15'}`}
                  >
                    {item.icon}
                  </button>
                ))}
              </div>

              {pipStyle !== 'split' && (
                <div
                  className={`absolute bottom-28 right-3.5 z-20 overflow-visible transition-all duration-300 ${pipStyle === 'circle' ? 'h-24 w-24' : pipStyle === 'dual' ? 'h-28 w-24' : 'h-28 w-20'}`}
                >
                  <div
                    className={`h-full w-full overflow-hidden border-2 border-white/85 bg-[#2a2723] shadow-2xl ${pipStyle === 'circle' ? 'rounded-full' : 'rounded-2xl'}`}
                  >
                    {swappedFeeds ? (
                      <Scene sizes="120px" className="brightness-95" />
                    ) : (
                      <CreatorPortraitScene />
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label="Swap front and back camera feeds"
                    onClick={() => setSwappedFeeds((v) => !v)}
                    className="absolute -left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-xs font-bold text-[#1a1a1a] shadow-lg transition-transform hover:scale-110"
                  >
                    ↻
                  </button>
                </div>
              )}
            </>
          )}

          {/* Tap-to-Focus Lock Reticle */}
          <div
            key={focusTick}
            style={{ left: `${focusPoint.x}%`, top: `${focusPoint.y}%` }}
            className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 text-2xl font-extralight text-white ${focusTick ? 'motion-safe:animate-[focus-lock_.5s_ease-out]' : 'opacity-65'}`}
          >
            +
          </div>

          {/* Bottom Camera Controls */}
          <div className="absolute inset-x-0 bottom-0 z-20 px-3 pb-3">
            <div className="mb-3 flex items-center justify-between px-4">
              <button
                type="button"
                aria-label="Cycle camera zoom"
                onClick={() =>
                  setZoomLevel((z) =>
                    z === '1×' ? '1.5×' : z === '1.5×' ? '2×' : '1×',
                  )
                }
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 font-mono text-[10px] text-white backdrop-blur-md hover:bg-black/75"
              >
                {zoomLevel}
              </button>

              <button
                type="button"
                aria-label={
                  recording ? 'Stop demo recording' : 'Start demo recording'
                }
                aria-pressed={recording}
                onClick={() => setRecording((v) => !v)}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-white shadow-[0_0_25px_rgba(0,0,0,0.45)] transition-transform active:scale-95"
              >
                <span
                  className={`bg-[#e63946] transition-all duration-300 ${recording ? 'h-5 w-5 rounded-md' : 'h-11 w-11 rounded-full group-hover:scale-95'}`}
                />
              </button>

              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/75"
              >
                <span className="h-6 w-6 rounded-full bg-white/95" />
              </span>
            </div>

            {/* Bottom Mode Dock */}
            <div className="flex items-center justify-between gap-1.5 rounded-2xl border border-white/10 bg-[#151514]/85 p-1.5 backdrop-blur-xl">
              <div className="h-7 w-7 overflow-hidden rounded-lg border border-white/20">
                <Scene sizes="36px" className="brightness-90" />
              </div>

              <div
                className="flex flex-1 items-center justify-center gap-0.5"
                role="tablist"
                aria-label="Cameon camera mode"
              >
                {(['Dual Lens', 'Single Lens', 'Front/Back'] as const).map(
                  (tab) => {
                    const active = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleTabChange(tab)}
                        className={`cursor-pointer rounded-full px-2 py-1 text-[9px] font-semibold tracking-tight transition-colors ${active ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-[#bcbab4] hover:text-white'}`}
                      >
                        {tab}
                      </button>
                    );
                  },
                )}
              </div>

              <button
                type="button"
                aria-label="Swap camera feeds"
                onClick={() => setSwappedFeeds((v) => !v)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs text-white hover:bg-white/15"
              >
                📷
              </button>
            </div>
          </div>
        </div>
      </div>

      <p
        role="status"
        className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a6a0]"
      >
        {recording
          ? 'LIVE DEMO RECORDING · ZERO WATERMARKS'
          : 'TRY DUAL LENS, SINGLE LENS TELEPROMPTER & FRONT/BACK'}
      </p>
    </div>
  );
}

function CreatorPortraitScene() {
  return (
    <svg
      viewBox="0 0 120 150"
      className="h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="portraitSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a7574" />
          <stop offset="65%" stopColor="#b89878" />
          <stop offset="100%" stopColor="#35312c" />
        </linearGradient>
      </defs>
      <rect width="120" height="150" fill="url(#portraitSky)" />
      <circle cx="60" cy="58" r="21" fill="#d9b296" />
      <path
        d="M39 54c3-16 14-24 23-24 12 0 21 9 21 25-7-6-15-8-23-7-8 1-14 3-21 6Z"
        fill="#24211f"
      />
      <path d="M18 150c3-33 20-48 42-48s39 15 42 48H18Z" fill="#464b46" />
    </svg>
  );
}
