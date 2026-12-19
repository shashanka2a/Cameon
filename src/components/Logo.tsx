'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icons';

export function Logo({
  large = false,
  priority = false,
  compactOnMobile = false,
}: {
  large?: boolean;
  priority?: boolean;
  compactOnMobile?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const iconSizeClass = large
    ? 'h-14 w-14'
    : compactOnMobile
      ? 'h-8 w-8 min-[768px]:h-11 min-[768px]:w-11'
      : 'h-11 w-11';
  const wordmarkSizeClass = large
    ? 'text-3xl'
    : compactOnMobile
      ? 'text-[20px] min-[768px]:text-2xl'
      : 'text-2xl';

  return (
    <Link
      href="/"
      aria-label="Cameon home"
      className="flex min-h-11 items-center gap-2 min-[768px]:gap-2.5"
    >
      {failed ? (
        <Icon
          name="camera"
          className={
            compactOnMobile ? '!h-7 !w-7 min-[768px]:!h-9 min-[768px]:!w-9' : '!h-9 !w-9'
          }
        />
      ) : (
        <Image
          src="/images/logo.png"
          alt="Cameon logo"
          width={large ? 56 : 44}
          height={large ? 56 : 44}
          priority={priority}
          onError={() => setFailed(true)}
          className={`${iconSizeClass} rounded-lg object-cover`}
        />
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`${wordmarkSizeClass} font-extrabold leading-none tracking-[-1px] min-[768px]:tracking-[-1.2px]`}
        >
          cameon<span className="text-[#e63946]">.</span>
        </span>
        <span
          className={`${compactOnMobile ? 'hidden min-[768px]:block' : ''} mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a8a6a0]`}
        >
          Dual Camera
        </span>
      </span>
    </Link>
  );
}
