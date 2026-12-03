'use client';

import Image from 'next/image';
import { useState } from 'react';

const SCENE_IMAGE_URL =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85';

export function Scene({
  className = '',
  priority = false,
  sizes = '(max-width: 1024px) 100vw, 700px',
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full ${className}`}
        role="img"
        aria-label="Mountain landscape under a warm sunset"
      >
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#758687" />
            <stop offset="1" stopColor="#e7c19a" />
          </linearGradient>
        </defs>
        <path fill="url(#sky)" d="M0 0h800v500H0z" />
        <path
          fill="#6d7774"
          d="m0 350 180-220 160 190 180-250 280 280v150H0Z"
        />
        <path
          fill="#b9b8a6"
          d="m390 250 130-180 115 140-97-50-32 42-25-34Z"
        />
        <path
          fill="#323d37"
          d="m0 400 220-130 230 130 200-90 150 100v90H0Z"
        />
      </svg>
    );
  }

  return (
    <Image
      src={SCENE_IMAGE_URL}
      alt="Sunlight falling over dramatic alpine peaks"
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
