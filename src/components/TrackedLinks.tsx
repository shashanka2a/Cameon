'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { trackEvent, type AnalyticsEventName } from '@/lib/analytics';

export function TrackedAppStoreLink({
  href,
  location,
  eventName = 'app_store_click',
  secondaryEvent,
  className,
  ariaLabel,
  children,
}: {
  href: string;
  location: string;
  eventName?: AnalyticsEventName;
  secondaryEvent?: AnalyticsEventName;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => {
        trackEvent(eventName, { location });
        if (secondaryEvent) {
          trackEvent(secondaryEvent, { location });
        }
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export function TrackedLink({
  href,
  eventName,
  location,
  feature,
  className,
  children,
}: {
  href: string;
  eventName: AnalyticsEventName;
  location: string;
  feature?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={() => {
        trackEvent(eventName, { location, feature });
      }}
      className={className}
    >
      {children}
    </Link>
  );
}

export function FeaturePageViewTracker({ feature }: { feature: string }) {
  useEffect(() => {
    trackEvent('feature_page_view', { feature });
  }, [feature]);

  return null;
}
