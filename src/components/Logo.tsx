'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from './Icons';

export function Logo({
  large = false,
  priority = false,
}: {
  large?: boolean;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href="#top"
      aria-label="Cameon home"
      className="flex min-h-11 items-center gap-2.5"
    >
      {failed ? (
        <Icon name="camera" className="!h-9 !w-9" />
      ) : (
        <Image
          src="/images/cameon-logo.jpg"
          alt="Cameon logo"
          width={large ? 56 : 44}
          height={large ? 56 : 44}
          priority={priority}
          onError={() => setFailed(true)}
          className={`${large ? 'h-14 w-14' : 'h-11 w-11'} rounded-lg object-cover`}
        />
      )}
      <span
        className={`${large ? 'text-3xl' : 'text-2xl'} font-extrabold tracking-[-1.2px]`}
      >
        cameon<span className="text-[#e63946]">.</span>
      </span>
    </a>
  );
}
