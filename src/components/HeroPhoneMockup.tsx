'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const LOOP_HIGHLIGHTS = [
  'DUAL LENS · 9:16 + 16:9 IN ONE TAKE',
  'SINGLE LENS · 4K 60 FPS CAPTURE',
  'FRONT / BACK · LIVE PIP & SWAP',
] as const;

export function HeroPhoneMockup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasTrackedPlayRef = useRef(false);
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let inViewport = true;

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

    const syncPlayback = () => {
      if (reducedMotionQuery.matches || !inViewport || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch(() => {});
    };

    const handlePlay = () => {
      if (hasTrackedPlayRef.current) return;
      hasTrackedPlayRef.current = true;
      trackEvent('hero_video_play', { location: 'hero_mockup' });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewport = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 },
    );

    observer.observe(container);
    video.addEventListener('timeupdate', syncHighlight);
    video.addEventListener('play', handlePlay);
    reducedMotionQuery.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);

    syncPlayback();

    return () => {
      observer.disconnect();
      video.removeEventListener('timeupdate', syncHighlight);
      video.removeEventListener('play', handlePlay);
      reducedMotionQuery.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  return (
    <figure
      ref={containerRef}
      className="relative flex min-w-0 flex-col items-center pb-3 pt-1"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 inset-y-4 bg-[radial-gradient(#56534b_0.75px,transparent_0.75px)] bg-[length:15px_15px] [mask-image:radial-gradient(ellipse,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e63946]/10 blur-3xl motion-safe:animate-pulse"
      />

      <div className="relative w-full max-w-[356px] sm:max-w-[386px]">
        <div className="relative aspect-[916/1752] w-full overflow-hidden rounded-[48px] drop-shadow-[0_32px_60px_rgba(0,0,0,0.72)] motion-safe:animate-[hero-float_6s_ease-in-out_infinite]">
          <video
            ref={videoRef}
            src="/cameon-hero-loop-v2.mp4"
            poster="/images/cameon-hero-poster.webp"
            width={916}
            height={1752}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Cameon iPhone app walkthrough showing simultaneous 9:16 and 16:9 Dual Lens capture, 4K 60 FPS Single Lens viewfinder, and live Front/Back picture-in-picture camera switching"
            aria-describedby="hero-video-description"
            className="h-full w-full scale-[1.005] object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent motion-safe:animate-[glass-sheen_5.5s_ease-in-out_infinite]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 h-6 w-64 rounded-full bg-black/70 blur-xl motion-safe:animate-[hero-shadow_6s_ease-in-out_infinite]"
        />
      </div>

      <figcaption id="hero-video-description" className="sr-only">
        Interactive product demonstration looping through Cameon recording 9:16
        vertical and 16:9 horizontal video at the same time, 4K 60 FPS manual
        camera framing, and front-and-back dual camera capture on iPhone.
      </figcaption>

      <div className="mt-6 flex flex-col items-center gap-2">
        <p
          role="status"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c6c3bd]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#e63946] motion-safe:animate-pulse"
          />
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
    </figure>
  );
}
