'use client';

import { useEffect, useRef, useState } from 'react';

const LOOP_HIGHLIGHTS = [
  'DUAL LENS · 9:16 + 16:9 IN ONE TAKE',
  'SINGLE LENS · FULL-FRAME CAPTURE',
  'FRONT / BACK · LIVE PIP & SWAP',
] as const;

export function HeroPhoneMockup() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) {
      video.pause();
      return;
    }

    const syncHighlight = () => {
      const t = video.currentTime;
      if (t < 2.9) {
        setHighlightIndex(0);
      } else if (t < 5.7) {
        setHighlightIndex(1);
      } else {
        setHighlightIndex(2);
      }
    };

    video.play().catch(() => {});
    video.addEventListener('timeupdate', syncHighlight);
    return () => video.removeEventListener('timeupdate', syncHighlight);
  }, []);

  return (
    <div className="relative flex min-w-0 flex-col items-center pb-3 pt-1">
      {/* Subtle radial dot matrix */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 inset-y-4 bg-[radial-gradient(#56534b_0.75px,transparent_0.75px)] bg-[length:15px_15px] [mask-image:radial-gradient(ellipse,black,transparent_72%)]"
      />
      {/* Ambient studio rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e63946]/10 blur-3xl motion-safe:animate-pulse"
      />

      {/* Floating Cropped iPhone Video Loop (~15% larger) */}
      <div className="relative w-full max-w-[356px] sm:max-w-[386px]">
        <div className="relative aspect-[916/1752] w-full overflow-hidden rounded-[48px] drop-shadow-[0_32px_60px_rgba(0,0,0,0.72)] motion-safe:animate-[hero-float_6s_ease-in-out_infinite]">
          <video
            ref={videoRef}
            src="/cameon-hero-loop.mp4"
            poster="/images/cameon-iphone-frame.png"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Cameon app demo looping Dual Lens, Single Lens, and Front/Back camera modes"
            className="h-full w-full scale-[1.005] object-cover"
          />

          {/* Subtle looping glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent motion-safe:animate-[glass-sheen_5.5s_ease-in-out_infinite]"
          />
        </div>

        {/* Synced breathing ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 h-6 w-64 rounded-full bg-black/70 blur-xl motion-safe:animate-[hero-shadow_6s_ease-in-out_infinite]"
        />
      </div>

      {/* Synced looping capability indicator */}
      <div className="mt-6 flex flex-col items-center gap-2">
        <p
          role="status"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c6c3bd]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse" />
          <span>{LOOP_HIGHLIGHTS[highlightIndex]}</span>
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
