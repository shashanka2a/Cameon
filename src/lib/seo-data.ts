import type { Metadata } from 'next';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeaturePageSummary {
  slug: string;
  path:
    | '/record-vertical-and-horizontal-video'
    | '/dual-camera-iphone'
    | '/voice-teleprompter';
  title: string;
  shortLabel: string;
  summary: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://cameon.xyz'
).replace(/\/$/, '');

export const SITE_NAME = 'Cameon';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6844909698';
export const APPLE_APP_ID = '6844909698';
export const SUPPORT_EMAIL = 'jagannathamshashank@gmail.com';
export const LAST_MODIFIED_ISO = '2026-12-19T00:00:00.000Z';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/cameon_app',
  tiktok: 'https://www.tiktok.com/@cameon_app',
} as const;

export const OG_IMAGE_SPEC = {
  url: `${SITE_URL}/cameon-og.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Cameon recording vertical and horizontal videos from a single take.',
} as const;

export const SITE_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  app: `${SITE_URL}/#app`,
} as const;

export const APP_DESCRIPTION =
  'Record vertical 9:16 and horizontal 16:9 videos simultaneously on iPhone and iPad, combine front and back cameras, use a voice-synced teleprompter, shoot up to 4K at 60 FPS, and save clean watermark-free exports on device.';

export const VERIFIED_FEATURES = [
  'Simultaneous 9:16 vertical and 16:9 horizontal video recording in one take',
  'Simultaneous front and back camera recording (MultiCam) on supported devices',
  'Picture-in-picture, split screen, circle, and diagonal camera layouts with live lens swap',
  'Voice-synced teleprompter with adjustable text size, opacity, scroll speed, and frame safe zones',
  'Up to 4K 60 FPS recording on supported iPhone and iPad models and modes',
  'Manual exposure, ISO, shutter speed, and white balance controls',
  'External microphone audio input support',
  'No watermarks and no account required with on-device processing',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      'Can I record vertical and horizontal video at the same time on iPhone?',
    answer:
      'Yes. Cameon records vertical 9:16 and horizontal 16:9 videos simultaneously, allowing you to save both formats from a single recording.',
  },
  {
    question: 'Can I record front and back cameras simultaneously?',
    answer:
      'Yes. Cameon supports simultaneous front and back camera recording on compatible devices, with picture-in-picture, split screen and diagonal layouts.',
  },
  {
    question:
      'How can I record YouTube videos and Instagram Reels at the same time?',
    answer:
      "Use Cameon's dual-format recording mode to capture a horizontal video for YouTube and a vertical video for Reels or Shorts in one take.",
  },
  {
    question: 'Does Cameon have a voice-controlled teleprompter?',
    answer:
      "Yes. Cameon's built-in teleprompter follows your voice as you speak and allows you to adjust text size, opacity and scrolling speed.",
  },
  {
    question: 'Can Cameon record 4K video at 60 FPS?',
    answer:
      'Cameon supports recording up to 4K at 60 FPS. Availability depends on your device and recording mode.',
  },
  {
    question: 'Does Cameon add a watermark?',
    answer:
      'No. Cameon saves and exports recordings without adding a watermark.',
  },
  {
    question: 'Does Cameon work offline?',
    answer:
      "Cameon's core recording and on-device processing features work without uploading your footage.",
  },
  {
    question: 'Is Cameon available for iPad?',
    answer:
      'Yes. Cameon is available for iPhone and iPad. Recording capabilities depend on the device.',
  },
  {
    question: 'Is Cameon free?',
    answer:
      'Yes, Cameon is free to download on the App Store and includes subscription-free starter HD recording with zero watermarks. Optional auto-renewing Cameon Pro subscriptions ($3.99/week with a 3-day free trial, $7.99/month, or $24.99/year) unlock 4K 60 FPS capture, dual-camera workflows, and voice-synced teleprompter controls; trials convert to paid subscriptions unless canceled at least 24 hours before renewal in Apple App Store settings.',
  },
];

export const FEATURE_LANDING_PAGES: FeaturePageSummary[] = [
  {
    slug: 'record-vertical-and-horizontal-video',
    path: '/record-vertical-and-horizontal-video',
    title: 'Dual Format 9:16 + 16:9',
    shortLabel: 'Vertical & Horizontal',
    summary:
      'Capture vertical video for Reels, Shorts, and TikTok alongside 16:9 widescreen for YouTube in one take.',
  },
  {
    slug: 'dual-camera-iphone',
    path: '/dual-camera-iphone',
    title: 'Front & Back Dual Camera',
    shortLabel: 'Front & Back Camera',
    summary:
      'Record your reaction and the scene in front of you simultaneously with PiP, split screen, and diagonal layouts.',
  },
  {
    slug: 'voice-teleprompter',
    path: '/voice-teleprompter',
    title: 'Voice-Synced Teleprompter',
    shortLabel: 'Voice Teleprompter',
    summary:
      'Deliver scripts on camera at your natural speaking pace with on-device voice tracking and frame safe zones.',
  },
];

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const canonicalPath = path === '/' ? '/' : path.replace(/\/$/, '');
  const canonicalAbsolute = absoluteUrl(canonicalPath);
  const socialTitle = ogTitle || title;
  const socialDescription = ogDescription || description;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalAbsolute,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: canonicalAbsolute,
      siteName: SITE_NAME,
      title: socialTitle,
      description: socialDescription,
      images: [
        {
          url: OG_IMAGE_SPEC.url,
          width: OG_IMAGE_SPEC.width,
          height: OG_IMAGE_SPEC.height,
          type: OG_IMAGE_SPEC.type,
          alt: OG_IMAGE_SPEC.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [
        {
          url: OG_IMAGE_SPEC.url,
          alt: OG_IMAGE_SPEC.alt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export function buildOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': SITE_IDS.organization,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo.png`,
    },
    email: SUPPORT_EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SUPPORT_EMAIL,
      url: `${SITE_URL}/support`,
    },
    sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.tiktok],
  };
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': SITE_IDS.website,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
      'Dual camera video recorder for iPhone and iPad to capture vertical and horizontal video in a single take.',
    inLanguage: 'en-US',
    publisher: {
      '@id': SITE_IDS.organization,
    },
  };
}

export function buildSoftwareApplicationNode() {
  return {
    '@type': 'SoftwareApplication',
    '@id': SITE_IDS.app,
    name: SITE_NAME,
    operatingSystem: 'iOS, iPadOS',
    applicationCategory: 'MultimediaApplication',
    description: APP_DESCRIPTION,
    url: `${SITE_URL}/`,
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    image: OG_IMAGE_SPEC.url,
    screenshot: [
      `${SITE_URL}/images/cameon-dual-format-recording.webp`,
      `${SITE_URL}/images/cameon-front-back-camera.webp`,
      `${SITE_URL}/images/cameon-voice-teleprompter.webp`,
      `${SITE_URL}/images/cameon-4k-camera-controls.webp`,
      `${SITE_URL}/images/cameon-recording-library.webp`,
    ],
    featureList: [...VERIFIED_FEATURES],
    publisher: {
      '@id': SITE_IDS.organization,
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Free HD Starter',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: APP_STORE_URL,
      },
      {
        '@type': 'Offer',
        name: 'Cameon Pro Weekly (after 3-day free trial)',
        price: '3.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: APP_STORE_URL,
      },
      {
        '@type': 'Offer',
        name: 'Cameon Pro Monthly',
        price: '7.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: APP_STORE_URL,
      },
      {
        '@type': 'Offer',
        name: 'Cameon Pro Yearly',
        price: '24.99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: APP_STORE_URL,
      },
    ],
  };
}

export function buildWebPageNode({
  path,
  name,
  description,
  breadcrumbId,
}: {
  path: string;
  name: string;
  description: string;
  breadcrumbId?: string;
}) {
  const url = absoluteUrl(path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': SITE_IDS.website,
    },
    about: {
      '@id': SITE_IDS.app,
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_SPEC.url,
    },
    ...(breadcrumbId
      ? {
          breadcrumb: {
            '@id': breadcrumbId,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbNode(
  items: { name: string; path: string }[],
  idPath: string,
) {
  const id = `${absoluteUrl(idPath)}#breadcrumb`;
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqNode(items: readonly FaqItem[], idPath = '/') {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(idPath)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleNode({
  path,
  headline,
  description,
  image,
  datePublished = LAST_MODIFIED_ISO,
  dateModified = LAST_MODIFIED_ISO,
}: {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    image: image || OG_IMAGE_SPEC.url,
    datePublished,
    dateModified,
    inLanguage: 'en-US',
    mainEntityOfPage: {
      '@id': `${url}#webpage`,
    },
    author: {
      '@id': SITE_IDS.organization,
    },
    publisher: {
      '@id': SITE_IDS.organization,
    },
    about: {
      '@id': SITE_IDS.app,
    },
  };
}
