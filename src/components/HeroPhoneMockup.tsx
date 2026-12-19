'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const LOOP_HIGHLIGHTS = [
  'Dual Lens · 9:16 + 16:9 in one take',
  'Single Lens · 4K 60 FPS capture',
  'Front / Back · Live PiP & swap',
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
      className="relative flex min-w-0 flex-col items-center pb-0 pt-0 min-[768px]:pb-3 min-[768px]:pt-1"
    >
      {/* Subtle warm ambient glow behind the device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,122,61,0.11),rgba(230,57,70,0.025)_55%,transparent_76%)] blur-2xl min-[768px]:h-80 min-[768px]:w-80"
      />

      <div className="relative w-[62vw] max-w-[260px] min-[768px]:w-full min-[768px]:max-w-[386px]">
        <div className="relative aspect-[916/1752] w-full overflow-hidden rounded-[34px] border border-white/[0.12] shadow-[0_24px_48px_rgba(0,0,0,0.68)] motion-safe:animate-[hero-float_6s_ease-in-out_infinite] min-[768px]:rounded-[48px] min-[768px]:shadow-[0_26px_54px_rgba(0,0,0,0.72)]">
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
        </div>
      </div>

      <figcaption id="hero-video-description" className="sr-only">
        Product demonstration looping through Cameon recording 9:16 vertical
        and 16:9 horizontal video at the same time, 4K 60 FPS manual camera
        framing, and front-and-back dual camera capture on iPhone.
      </figcaption>

      {/* Capability indicator hidden on mobile to keep the preview clean */}
      <div className="mt-5 hidden flex-col items-center gap-1.5 min-[768px]:flex">
        <p
          role="status"
          className="flex items-center gap-2 text-xs font-medium text-[#d4d0c8]"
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
              className={`h-1 rounded-full transition-all duration-300 ${idx === highlightIndex ? 'w-5 bg-[#e63946]' : 'w-1.5 bg-[#4b4b48]'}`}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
