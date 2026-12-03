'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { Logo } from './Logo';
import { Scene } from './Scene';
import { FAQ_ITEMS } from '@/lib/seo-data';

function useMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || reduced.matches) return;
          entry.target.animate(
            [{ transform: 'translateY(32px)' }, { transform: 'translateY(0)' }],
            { duration: 950, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' },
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

const HERO_LINES = ['Shoot wide.', 'Shoot vertical.', 'One take.'];

const WORKFLOW_STEPS = [
  ['01', 'Frame your story', 'Pick your ratios and cameras.'],
  ['02', 'Hit record', 'Be present. We get every angle.'],
  ['03', 'Post everywhere', 'Export clean. Share your way.'],
] as const;

const PLANS = [
  {
    name: 'Free Forever',
    price: '$0',
    period: '/ forever',
    caption: 'Everything you need to hit record.',
    features: [
      '1080p dual-ratio capture',
      'Front + back camera',
      'Zero watermarks. Always.',
    ],
    cta: 'Start creating',
    pro: false,
  },
  {
    name: 'Pro Monthly',
    price: '$7.99',
    period: '/ month',
    caption: 'Your whole creative toolkit, month to month.',
    features: [
      'Everything in Free',
      '4K capture up to 60fps',
      'Teleprompter + all pro tools',
    ],
    cta: 'Go Pro',
    pro: false,
  },
  {
    name: 'Pro Yearly',
    price: '$59',
    period: '/ year',
    caption: 'Save 38% billed annually.',
    features: [
      'Everything in Pro Monthly',
      '4K capture up to 60fps',
      'All future feature updates',
    ],
    cta: 'Go Pro Yearly',
    pro: true,
  },
] as const;

export function CameonLanding() {
  useMotion();
  const [mode, setMode] = useState<'9:16' | '16:9' | 'BOTH'>('BOTH');
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [focusPoint, setFocusPoint] = useState({ x: 50, y: 50 });
  const [focusTick, setFocusTick] = useState(0);
  const cameraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  const timecode = `00:${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
  const [layout, setLayout] = useState<'PiP' | 'Split' | 'Diagonal'>('PiP');
  const [safe, setSafe] = useState(true);
  const [takes, setTakes] = useState(3);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState('Free Forever');
  const [download, setDownload] = useState(false);
  const [platform, setPlatform] = useState<'iOS' | 'Android'>('iOS');

  const openDownload = (
    plan = 'Free Forever',
    os: 'iOS' | 'Android' = 'iOS',
  ) => {
    setSelectedPlan(plan);
    setPlatform(os);
    setDownload(true);
    window.setTimeout(() => {
      document.getElementById('download')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
        block: 'center',
      });
    }, 30);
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
            {['Features', 'Workflow', 'Pricing', 'FAQ'].map((item) => (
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
          <button
            type="button"
            onClick={() => openDownload()}
            className={`${button} flex items-center gap-3 rounded-full bg-[#f2efe9] px-5 text-sm font-semibold text-[#1a1a1a] hover:bg-white`}
          >
            <span className="h-2 w-2 rounded-full bg-[#e63946]" />
            Get Cameon
            <Icon name="arrow" className="!h-4 !w-4" />
          </button>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto max-w-[1328px] px-6 pb-15 pt-16 lg:px-10 lg:pb-20 lg:pt-23">
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.1fr] lg:gap-10">
            <div className="relative z-10">
              <div className={`${micro} mb-7 flex items-center gap-2.5 text-[#c6c3bd]`}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-[record-pulse_2.5s_ease-in-out_infinite]" />
                ONE CAMERA. EVERY FORMAT.
              </div>
              <h1
                aria-label="Shoot wide. Shoot vertical. One take."
                className="text-[clamp(48px,5.5vw,79px)] font-semibold leading-[1.04] tracking-[-0.07em]"
              >
                {HERO_LINES.map((line, i) => (
                  <span
                    aria-hidden="true"
                    key={line}
                    className={`block overflow-hidden pb-1 ${i === 2 ? 'text-[#a8a6a0]' : ''}`}
                  >
                    <span
                      className="block motion-safe:animate-[type-enter_1.1s_cubic-bezier(.16,1,.3,1)_both]"
                      style={{ animationDelay: `${i * 110}ms` }}
                    >
                      {line}
                      {i === 2 && (
                        <span className="ml-1 inline-block h-3 w-3 rounded-full bg-[#e63946] align-baseline md:h-4 md:w-4" />
                      )}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="mt-7 max-w-[390px] text-base leading-7 text-[#a8a6a0]">
                Your best moments don’t happen twice. Capture 9:16 and 16:9 at
                the same time. Two cameras. Zero watermarks. All you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <StoreButton
                  os="iOS"
                  onClick={() => openDownload('Free Forever', 'iOS')}
                />
                <StoreButton
                  os="Android"
                  onClick={() => openDownload('Free Forever', 'Android')}
                />
              </div>
            </div>

            <div className="relative min-w-0 pb-8 pt-7 [perspective:1200px] lg:-mr-5">
              <div className="absolute -inset-x-5 inset-y-0 bg-[radial-gradient(#56534b_0.7px,transparent_0.7px)] bg-[length:15px_15px] [mask-image:radial-gradient(ellipse,black,transparent_72%)]" />
              <div
                ref={cameraRef}
                onPointerMove={(event) => {
                  if (
                    event.pointerType !== 'mouse' ||
                    window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ) {
                    return;
                  }
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.transform = `rotateX(${-(event.clientY - rect.top - rect.height / 2) / 95}deg) rotateY(${(event.clientX - rect.left - rect.width / 2) / 95}deg)`;
                }}
                onPointerLeave={() => {
                  if (cameraRef.current) cameraRef.current.style.transform = '';
                }}
                className="relative mx-1 rounded-[36px] border border-[#4b4b48] bg-[#101110] p-2.5 shadow-[0_28px_60px_#0006,inset_0_1px_0_#ffffff20] transition-transform duration-500 ease-out will-change-transform"
              >
                <div className="relative h-[310px] overflow-hidden rounded-[27px] sm:h-[370px] lg:h-[365px]">
                  <Scene
                    priority
                    className="brightness-[0.78] saturate-[0.65] motion-safe:animate-[scene-drift_18s_ease-in-out_infinite_alternate]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
                  <button
                    type="button"
                    aria-label="Set camera focus point"
                    className="absolute inset-x-0 bottom-20 top-16 cursor-crosshair focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                    onClick={(event) => {
                      const parent = event.currentTarget.parentElement;
                      if (!parent) return;
                      const rect = parent.getBoundingClientRect();
                      setFocusPoint({
                        x:
                          ((event.clientX
                            ? event.clientX - rect.left
                            : rect.width / 2) /
                            rect.width) *
                          100,
                        y:
                          ((event.clientY
                            ? event.clientY - rect.top
                            : rect.height / 2) /
                            rect.height) *
                          100,
                      });
                      setFocusTick((v) => v + 1);
                    }}
                  />
                  <div className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-[#101110]" />
                  <div
                    className={`${micro} pointer-events-none absolute left-5 right-5 top-10 flex justify-between text-white`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full bg-[#e63946] ${recording ? 'motion-safe:animate-[record-pulse_1.4s_ease-in-out_infinite]' : ''}`}
                      />
                      {recording ? 'REC' : 'STBY'}{' '}
                      <span className="ml-2 tabular-nums">{timecode}</span>
                    </span>
                    <span>4K · 60</span>
                  </div>
                  <div
                    className={`pointer-events-none absolute inset-y-16 left-1/2 -translate-x-1/2 border border-white/75 transition-all duration-500 motion-reduce:transition-none ${mode === '16:9' ? 'w-[90%] opacity-0' : 'w-[37%]'}`}
                  >
                    <span className={`${micro} absolute -top-5 left-0 text-white`}>
                      9:16
                    </span>
                    <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-white" />
                    <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-white" />
                  </div>
                  <div
                    className={`pointer-events-none absolute inset-x-6 top-1/2 h-[67%] -translate-y-1/2 border border-[#f2efe9]/60 transition-all duration-500 motion-reduce:transition-none ${mode === '9:16' ? 'scale-90 opacity-0' : ''}`}
                  >
                    <span
                      className={`${micro} absolute bottom-2 left-2 text-white`}
                    >
                      16:9
                    </span>
                  </div>
                  <div
                    key={focusTick}
                    style={{ left: `${focusPoint.x}%`, top: `${focusPoint.y}%` }}
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-3xl font-extralight text-white ${focusTick ? 'motion-safe:animate-[focus-lock_.5s_ease-out]' : ''}`}
                  >
                    +
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                    <span className={`${micro} text-white`}>
                      1× <span className="ml-3">± 0.0</span>
                    </span>
                    <button
                      type="button"
                      aria-label={
                        recording
                          ? 'Stop demo recording'
                          : 'Start demo recording'
                      }
                      aria-pressed={recording}
                      onClick={() => setRecording(!recording)}
                      className={`${button} group flex h-14 w-14 items-center justify-center rounded-full border-2 border-white hover:shadow-[0_0_25px_#e6394660]`}
                    >
                      <span
                        className={`bg-[#e63946] transition-all duration-300 ${recording ? 'h-6 w-6 rounded-md' : 'h-11 w-11 rounded-full group-hover:scale-90'}`}
                      />
                    </button>
                    <Icon name="rotate" className="text-white" />
                  </div>
                </div>
              </div>

              <div
                className="relative mx-auto mt-6 flex w-fit items-center gap-1 rounded-full border border-[#3b3b38] bg-[#242423] p-1"
                role="group"
                aria-label="Capture aspect ratio"
              >
                {(['9:16', '16:9', 'BOTH'] as const).map((ratio) => (
                  <button
                    type="button"
                    key={ratio}
                    aria-pressed={mode === ratio}
                    onClick={() => setMode(ratio)}
                    className={`${button} ${micro} min-w-20 rounded-full px-4 ${mode === ratio ? 'bg-[#f2efe9] text-[#1a1a1a]' : 'text-[#bbb8b2] hover:text-white'}`}
                  >
                    {ratio}
                    {ratio === 'BOTH' && (
                      <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#e63946]" />
                    )}
                  </button>
                ))}
              </div>
              <p
                role="status"
                className={`${micro} relative mt-3 text-center text-[#a8a6a0]`}
              >
                {recording
                  ? 'DEMO RECORDING · NOTHING IS SAVED'
                  : 'SWITCH RATIOS. TAP TO FOCUS. HIT RECORD.'}
              </p>
              <div className="absolute -right-1 top-0 font-mono text-xs text-[#a8a6a0]">
                CAM—01 <span className="ml-3">+</span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="One moment. Every perspective."
          className="relative mb-20 overflow-hidden py-10 md:py-16"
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
            <span
              aria-hidden="true"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e63946] text-[#e63946] md:h-16 md:w-16"
            >
              <Icon
                name="arrow"
                className="!h-6 !w-6 -rotate-45 md:!h-9 md:!w-9"
              />
            </span>
          </div>
          <p className={`${micro} relative mt-5 text-center text-[#a8a6a0]`}>
            STAY IN THE MOMENT. NOT IN THE SETTINGS.
          </p>
        </section>

        <section
          id="features"
          className="mx-auto max-w-[1328px] scroll-mt-28 px-6 pb-22 lg:px-10"
        >
          <div className="mb-9 flex items-end justify-between gap-5">
            <div>
              <p className={`${micro} mb-4 text-[#a8a6a0]`}>
                01 / BUILT FOR THE WAY YOU CREATE
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.05em] md:text-[40px]">
                Less setup. More making.
              </h2>
            </div>
            <p className="hidden max-w-62 text-sm leading-6 text-[#a8a6a0] md:block">
              A pocket-sized production studio.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Feature
              title="Every ratio. One recording."
              description="A vertical, a horizontal, and your original. Three separate files. Zero compromises."
              tag="DUAL-RATIO CAPTURE"
            >
              <div className="relative flex h-40 items-center justify-center">
                <div className="relative h-25 w-41 overflow-hidden rounded border border-[#77766c]">
                  <Scene
                    sizes="180px"
                    className="brightness-75 saturate-50"
                  />
                  <span className="absolute bottom-2 left-2 font-mono text-xs text-white">
                    16:9
                  </span>
                </div>
                <div className="absolute right-8 top-3 h-32 w-18 overflow-hidden rounded border-2 border-[#ccc9be] shadow-xl">
                  <Scene
                    sizes="90px"
                    className="brightness-75 saturate-50"
                  />
                  <span className="absolute bottom-2 left-2 font-mono text-xs text-white">
                    9:16
                  </span>
                </div>
                <span
                  className={`${micro} absolute bottom-0 right-1 text-[#bdbab3]`}
                >
                  3 RAW FILES ↗
                </span>
              </div>
            </Feature>

            <Feature
              title="Both sides of the story."
              description="Capture what you see. And how you see it. Front and back, perfectly in sync."
              tag="DUAL-CAMERA LAYOUTS"
            >
              <div className="mx-auto h-28 w-43 overflow-hidden rounded border border-[#565651] bg-[#343b39]">
                <div className="relative h-full">
                  <Scene
                    sizes="180px"
                    className="brightness-75 saturate-50"
                  />
                  <div
                    className={`absolute flex items-center justify-center overflow-hidden border border-[#c8c4b8] bg-[#b2a18a] text-3xl text-[#373a33] transition-all ${layout === 'PiP' ? 'bottom-2 right-2 h-15 w-12 rounded-md' : layout === 'Split' ? 'inset-y-0 right-0 w-1/2' : 'inset-0 [clip-path:polygon(100%_0,100%_100%,0_100%)]'}`}
                  >
                    <svg
                      viewBox="0 0 60 80"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <circle cx="30" cy="27" r="13" fill="#5c6055" />
                      <path
                        d="M4 80V65a26 26 0 0 1 52 0v15"
                        fill="#5c6055"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-1 flex justify-center gap-1">
                {(['PiP', 'Split', 'Diagonal'] as const).map((option) => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => setLayout(option)}
                    aria-pressed={layout === option}
                    className={`${button} rounded px-2 font-mono text-xs ${layout === option ? 'text-[#f2efe9]' : 'text-[#a8a6a0]'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </Feature>

            <Feature
              title="Stay in your flow."
              description="A teleprompter that follows your voice. Safe zones that keep every word in frame."
              tag="VOICE-TRACKED TELEPROMPTER"
            >
              <div className="relative mx-auto h-28 w-46 overflow-hidden rounded border border-[#454540] bg-[#1c1c1b]">
                <svg
                  viewBox="0 0 220 120"
                  className="h-full w-full"
                  role="img"
                  aria-label="Animated voice-tracked teleprompter preview"
                >
                  <defs>
                    <clipPath id="prompter-window">
                      <rect x="26" y="26" width="168" height="78" rx="4" />
                    </clipPath>
                    <linearGradient id="prompter-fade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1c1c1b" stopOpacity="1" />
                      <stop offset="22%" stopColor="#1c1c1b" stopOpacity="0" />
                      <stop offset="78%" stopColor="#1c1c1b" stopOpacity="0" />
                      <stop offset="100%" stopColor="#1c1c1b" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  <g>
                    <circle
                      cx="24"
                      cy="15"
                      r="3"
                      fill="#e63946"
                      className="motion-safe:animate-pulse"
                    />
                    {[
                      { x: 34, delay: '0ms' },
                      { x: 39, delay: '120ms' },
                      { x: 44, delay: '240ms' },
                      { x: 49, delay: '90ms' },
                      { x: 54, delay: '180ms' },
                    ].map((bar) => (
                      <rect
                        key={bar.x}
                        x={bar.x}
                        y="9"
                        width="2.5"
                        height="12"
                        rx="1.25"
                        fill="#c4c0b8"
                        style={{
                          transformOrigin: `${bar.x + 1.25}px 15px`,
                          animationDelay: bar.delay,
                        }}
                        className="motion-safe:animate-[wave-bar_1s_ease-in-out_infinite]"
                      />
                    ))}
                    <text
                      x="196"
                      y="18"
                      textAnchor="end"
                      fill="#a8a6a0"
                      fontSize="8"
                      fontFamily="var(--font-mono), monospace"
                      letterSpacing="1"
                    >
                      VOICE SYNC
                    </text>
                  </g>

                  <rect
                    x="24"
                    y="55"
                    width="172"
                    height="19"
                    rx="3"
                    fill="#eee9dd"
                  />

                  <g clipPath="url(#prompter-window)">
                    <g
                      className="motion-safe:animate-[prompter-scroll_6s_ease-in-out_infinite]"
                      fontFamily="var(--font-sans), sans-serif"
                    >
                      <text
                        x="110"
                        y="44"
                        textAnchor="middle"
                        fill="#8d8a83"
                        fontSize="10.5"
                      >
                        You don’t need more gear.
                      </text>
                      <text
                        x="110"
                        y="68"
                        textAnchor="middle"
                        fill="#1a1a1a"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        Just a different perspective.
                      </text>
                      <text
                        x="110"
                        y="92"
                        textAnchor="middle"
                        fill="#a8a6a0"
                        fontSize="10.5"
                      >
                        Let’s make something.
                      </text>
                      <text
                        x="110"
                        y="114"
                        textAnchor="middle"
                        fill="#8d8a83"
                        fontSize="10.5"
                      >
                        One take. Every frame.
                      </text>
                    </g>
                  </g>

                  <rect
                    x="26"
                    y="26"
                    width="168"
                    height="78"
                    fill="url(#prompter-fade)"
                    pointerEvents="none"
                  />

                  {safe && (
                    <g
                      stroke="#e63946"
                      strokeOpacity="0.8"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    >
                      <line x1="20" y1="8" x2="20" y2="112" />
                      <line x1="200" y1="8" x2="200" y2="112" />
                    </g>
                  )}
                </svg>
              </div>
              <button
                type="button"
                onClick={() => setSafe(!safe)}
                aria-pressed={safe}
                className={`${button} mx-auto flex items-center gap-2 font-mono text-xs text-[#c4c0b8]`}
              >
                <span
                  className={`flex h-4 w-7 items-center rounded-full px-0.5 ${safe ? 'justify-end bg-[#e63946]' : 'bg-[#555]'}`}
                >
                  <span className="h-3 w-3 rounded-full bg-white" />
                </span>
                SAFE ZONES {safe ? 'ON' : 'OFF'}
              </button>
            </Feature>

            <Feature
              title="Good take. Next take."
              description="Missed a word? Keep the good parts. Retake and stitch without leaving the camera."
              tag="RETAKE & STITCH"
            >
              <div className="flex h-28 items-center gap-1 px-2">
                {Array.from({ length: takes }, (_, i) => (
                  <div
                    key={i}
                    className="relative h-18 min-w-0 flex-1 overflow-hidden rounded border border-[#6b6c5e]"
                  >
                    <Scene
                      sizes="90px"
                      className="brightness-75 saturate-50"
                    />
                    <span className="absolute bottom-1 left-1 font-mono text-xs text-white">
                      0{i + 1}
                    </span>
                  </div>
                ))}
                <span className="text-[#e63946]">│</span>
              </div>
              <button
                type="button"
                onClick={() => setTakes(takes === 4 ? 1 : takes + 1)}
                className={`${button} mx-auto flex items-center gap-2 font-mono text-xs text-[#c4c0b8]`}
              >
                <Icon name="rotate" className="!h-3.5 !w-3.5" />
                {takes === 4 ? 'START OVER' : '+ RETAKE'}
                <span className="text-[#a8a6a0]">{takes} CLIPS</span>
              </button>
            </Feature>
          </div>
        </section>

        <section id="workflow" className="border-y border-[#333] bg-[#1e1e1d]">
          <div className="mx-auto grid max-w-[1328px] gap-8 px-6 py-12 lg:grid-cols-[1fr_2fr] lg:px-10">
            <div>
              <p className={`${micro} mb-3 text-[#a8a6a0]`}>02 / THE WORKFLOW</p>
              <h2 className="text-2xl font-medium tracking-tight">
                Make it. Don’t overthink it.
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {WORKFLOW_STEPS.map(([n, title, copy]) => (
                <div key={n}>
                  <span className={`${micro} text-[#e63946]`}>{n} —</span>
                  <h3 className="mb-2 mt-3 text-base font-medium">{title}</h3>
                  <p className="text-sm leading-6 text-[#a8a6a0]">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="mx-auto max-w-[1150px] scroll-mt-28 px-6 py-22 lg:px-10"
        >
          <div className="mb-11 text-center">
            <p className={`${micro} mb-4 text-[#a8a6a0]`}>
              03 / NO FINE PRINT ENERGY
            </p>
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.05em] md:text-[42px]">
              Creator-first pricing.
              <br />
              <span className="text-[#a8a6a0]">Zero weekly traps.</span>
            </h2>
            <p className="mt-5 text-sm text-[#a8a6a0]">
              Your creativity isn’t a subscription treadmill. Pick what works
              for you.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`group relative flex min-w-0 flex-col rounded-xl border bg-[#232323] p-6 transition-[background-color,border-color,box-shadow] duration-500 hover:bg-[#292927] hover:shadow-[0_20px_55px_#0003] ${plan.pro ? 'border-[#e63946]/80 hover:shadow-[0_16px_60px_#e6394612]' : 'border-[#373735] hover:border-[#777268]'}`}
              >
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-medium">{plan.name}</h3>
                  {plan.pro && (
                    <span
                      className={`${micro} flex items-center gap-1.5 rounded bg-[#e63946]/10 px-2 py-1 text-[#ff8790]`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
                      THE SWEET SPOT
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-medium tracking-[-0.06em]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[#a8a6a0]">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#a8a6a0]">
                  {plan.caption}
                </p>
                <div className="my-6 h-px bg-[#393937]" />
                <ul className="mb-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm text-[#ccc8c0]"
                    >
                      <Icon name="check" className="!h-4 !w-4" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openDownload(plan.name)}
                  className={`${button} mt-auto flex w-full items-center justify-center gap-3 rounded-full border px-4 py-2 text-sm font-semibold ${plan.pro ? 'border-[#f2efe9] bg-[#f2efe9] text-[#1a1a1a] hover:bg-white' : 'border-[#4b4b47] hover:bg-[#30302e]'}`}
                >
                  {plan.cta}
                  <Icon name="arrow" className="!h-4 !w-4" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="mx-auto max-w-[1150px] scroll-mt-28 px-6 py-20 lg:px-10"
        >
              <div className="mb-10">
                <p className={`${micro} mb-4 text-[#a8a6a0]`}>
                  04 / QUESTIONS &amp; ANSWERS
                </p>
                <h2 className="text-3xl font-medium tracking-[-0.05em] md:text-[40px]">
                  Built for creators who film everywhere.
                </h2>
              </div>
              <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <div
                      key={item.question}
                      data-reveal
                      className={`rounded-xl border transition-colors duration-300 ${isOpen ? 'border-[#55534d] bg-[#262624]' : 'border-[#363634] bg-[#232323] hover:border-[#4b4b47]'}`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a]"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className={`${micro} shrink-0 text-[#e63946]`}>
                            0{idx + 1}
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
                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 pl-14 text-sm leading-6 text-[#a8a6a0]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="download" className="border-y border-[#333] bg-[#232323]">
              <div className="mx-auto flex max-w-[1328px] flex-col items-start justify-between gap-7 px-6 py-12 md:flex-row md:items-center lg:px-10">
                <div>
                  <p
                    className={`${micro} mb-3 flex items-center gap-2 text-[#bdb9b1]`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
                    READY WHEN YOU ARE
                  </p>
                  <h2 className="text-3xl font-medium tracking-[-0.05em]">
                    Your next great take starts here.
                  </h2>
                  {download && (
                    <p
                      role="status"
                      className="mt-3 max-w-lg text-sm leading-6 text-[#ccc8c0]"
                    >
                      {selectedPlan} for {platform} selected. Cameon is coming soon
                      — store downloads and purchases aren’t live in this preview.
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  <StoreButton
                    os="iOS"
                    onClick={() => openDownload(selectedPlan, 'iOS')}
                  />
                  <StoreButton
                    os="Android"
                    onClick={() => openDownload(selectedPlan, 'Android')}
                  />
                </div>
              </div>
            </section>
          </main>

          <footer className="mx-auto max-w-[1328px] px-6 py-9 lg:px-10">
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
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#a8a6a0]">
                <span>
                  © {new Date().getFullYear()} CAMEON. MADE FOR YOUR POINT OF VIEW.
                </span>
                <div className="flex gap-6 font-sans text-sm text-[#c2beb6]">
                  <Link
                    className={`${button} flex items-center hover:text-white`}
                    href="/privacy"
                  >
                    Privacy Policy
                  </Link>
                  <a
                    className={`${button} flex items-center hover:text-white`}
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram ↗
                  </a>
                  <a
                    className={`${button} flex items-center hover:text-white`}
                    href="https://www.tiktok.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    TikTok ↗
                  </a>
                </div>
              </div>
          </footer>
        </div>
        );
}

        function StoreButton({
          os,
          onClick,
}: {
          os: 'iOS' | 'Android';
  onClick: () => void;
}) {
  return (
        <button
          type="button"
          onClick={onClick}
          className={`${button} flex min-w-36 items-center justify-center gap-2.5 rounded-lg border border-[#55534d] bg-[#f2efe9] px-4 py-2 text-[#1a1a1a] hover:bg-white`}
        >
          <Icon name={os === 'iOS' ? 'apple' : 'play'} className="!h-6 !w-6" />
          <span className="text-left">
            <span className="block text-xs leading-4">
              {os === 'iOS' ? 'Download on the' : 'GET IT ON'}
            </span>
            <span className="block text-base font-semibold leading-5">
              {os === 'iOS' ? 'App Store' : 'Google Play'}
            </span>
          </span>
        </button>
        );
}

        function Feature({
          title,
          description,
          tag,
          children,
}: {
        title: string;
        description: string;
        tag: string;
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
          className="group relative min-w-0 overflow-hidden rounded-xl border border-[#363634] bg-[#232323] p-5 transition-[border-color,box-shadow] duration-500 hover:border-[#777268] hover:shadow-[0_15px_40px_#0003]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),#f2efe909,transparent)]"
          />
          <div
            className={`${micro} relative mb-4 flex justify-between gap-2 text-[#a8a6a0]`}
          >
            <span>{tag}</span>
            <span className="transition-transform duration-500 group-hover:rotate-90 group-hover:text-[#e63946]">
              +
            </span>
          </div>
          <div className="relative mb-6 flex h-41 flex-col justify-center transition-transform duration-700 ease-out group-hover:-translate-y-1 motion-reduce:transform-none">
            {children}
          </div>
          <h3 className="mb-3 text-lg font-medium tracking-[-0.035em]">{title}</h3>
          <p className="text-sm leading-6 text-[#a8a6a0]">{description}</p>
        </article>
        );
}
