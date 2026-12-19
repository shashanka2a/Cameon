'use client';

export type AnalyticsEventName =
  | 'app_store_click'
  | 'hero_cta_click'
  | 'feature_cta_click'
  | 'faq_expand'
  | 'feature_page_view'
  | 'hero_video_play';

export interface AnalyticsEventPayload {
  location?: string;
  page_path?: string;
  label?: string;
  question?: string;
  feature?: string;
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, unknown> },
    ) => void;
  }
}

/**
 * Emits lightweight, privacy-safe product conversion and engagement events.
 * Forwards to an existing analytics global (gtag, plausible, or dataLayer) if
 * configured without installing additional third-party scripts or storing PII.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventPayload = {},
): void {
  if (typeof window === 'undefined') return;

  const pagePath = params.page_path || window.location.pathname;
  const payload = Object.fromEntries(
    Object.entries({
      ...params,
      page_path: pagePath,
    }).filter(([, value]) => value !== undefined),
  );

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }

    if (typeof window.plausible === 'function') {
      window.plausible(eventName, { props: payload });
    }

    window.dispatchEvent(
      new CustomEvent('cameon:analytics', {
        detail: { event: eventName, ...payload },
      }),
    );
  } catch {
    // Telemetry must never interrupt user navigation or playback.
  }
}
