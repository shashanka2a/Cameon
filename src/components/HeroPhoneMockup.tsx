'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const LOOP_HIGHLIGHTS = [
  'DUAL LENS · 9:16 + 16:9 IN ONE TAKE',
  'FRONT / BACK · SWAP FEEDS & PiP LIVE',
  'TELEPROMPTER · VOICE-SYNCED SCRIPT',
] as const;

export function HeroPhoneMockup() {
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % LOOP_HIGHLIGHTS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative flex min-w-0 flex-col items-center pb-6 pt-2">
      {/* Subtle radial dot matrix */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 inset-y-4 bg-[radial-gradient(#56534b_0.75px,transparent_0.75px)] bg-[length:15px_15px] [mask-image:radial-gradient(ellipse,black,transparent_72%)]"
      />
      {/* Ambient studio rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e63946]/12 blur-3xl motion-safe:animate-pulse"
      />

      {/* Floating Reference iPhone Frame */}
      <div className="relative w-full max-w-[310px] sm:max-w-[336px]">
        <div className="relative overflow-hidden rounded-[50px] drop-shadow-[0_32px_60px_rgba(0,0,0,0.72)] motion-safe:animate-[hero-float_6s_ease-in-out_infinite]">
          <Image
            src="/images/cameon-iphone-frame.png"
            alt="Cameon dual camera app running on iPhone showing simultaneous 9:16 vertical and 16:9 horizontal preview"
            width={368}
            height={721}
            priority
            className="block h-auto w-full select-none"
          />

          {/* Subtle looping glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent motion-safe:animate-[glass-sheen_5.5s_ease-in-out_infinite]"
          />
        </div>

        {/* Synced breathing ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 h-6 w-56 rounded-full bg-black/70 blur-xl motion-safe:animate-[hero-shadow_6s_ease-in-out_infinite]"
        />
      </div>

      {/* Smooth looping capability indicator */}
      <div className="mt-8 flex flex-col items-center gap-2.5">
        <p
          role="status"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c6c3bd]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
          <span key={highlightIndex} className="transition-opacity duration-500">
            {LOOP_HIGHLIGHTS[highlightIndex]}
          </span>
        </p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {LOOP_HIGHLIGHTS.map((item, idx) => (
            <span
              key={item}
              className={`h-1 rounded-full transition-all duration-500 ${idx === highlightIndex ? 'w-5 bg-[#e63946]' : 'w-1.5 bg-[#4b4b48]'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
