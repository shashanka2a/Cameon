'use client';

import { TrackedAppStoreLink } from '@/components/TrackedLinks';
import type { AnalyticsEventName } from '@/lib/analytics';

/**
 * Official Apple-styled white App Store badge sized for dark backgrounds
 * (~15% larger than baseline) with subtle ambient shadow and 1.03 hover scale.
 */
export function AppStoreBadge({
  href,
  location,
  secondaryEvent,
  supportingText,
  align = 'left',
}: {
  href: string;
  location: string;
  secondaryEvent?: AnalyticsEventName;
  supportingText?: string;
  align?: 'left' | 'center' | 'right';
}) {
  const alignClasses =
    align === 'center'
      ? 'items-center text-center'
      : align === 'right'
        ? 'items-start md:items-end md:text-right'
        : 'items-start text-left';

  return (
    <div className={`inline-flex flex-col ${alignClasses}`}>
      <TrackedAppStoreLink
        href={href}
        location={location}
        eventName="app_store_click"
        secondaryEvent={secondaryEvent}
        ariaLabel="Download Cameon on the App Store"
        className="group inline-flex h-[64px] min-w-[218px] items-center justify-center gap-3.5 rounded-[12px] border border-[#a6a6a6] bg-white px-5 text-black shadow-[0_14px_34px_rgba(0,0,0,0.55),0_2px_16px_rgba(255,255,255,0.08)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:scale-[1.03] hover:bg-[#f7f7f7] hover:shadow-[0_18px_42px_rgba(0,0,0,0.62),0_4px_22px_rgba(255,255,255,0.14)] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a] sm:h-[71px] sm:min-w-[240px] sm:px-6"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8 shrink-0 fill-current text-black sm:h-[34px] sm:w-[34px]"
          aria-hidden="true"
        >
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
        </svg>
        <span className="flex flex-col text-left">
          <span className="text-[11px] font-medium leading-none tracking-[0.015em] text-black/80 sm:text-[12px]">
            Download on the
          </span>
          <span className="mt-0.5 text-[22px] font-semibold leading-[1.08] tracking-[-0.025em] text-black sm:text-[24px]">
            App Store
          </span>
        </span>
      </TrackedAppStoreLink>
      {supportingText && (
        <p className="mt-3 flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-[#dad7d0] sm:text-[13px]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e63946]"
          />
          <span>{supportingText}</span>
        </p>
      )}
    </div>
  );
}
