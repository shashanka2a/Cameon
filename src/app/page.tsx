import { CameonLanding } from '@/components/CameonLanding';
import { FAQ_ITEMS } from '@/lib/seo-data';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cameon.app';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Cameon',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/logo.png`,
        width: 1254,
        height: 1254,
      },
      sameAs: [
        'https://www.instagram.com/cameon_app',
        'https://www.tiktok.com/@cameon_app',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Cameon',
      url: siteUrl,
      description:
        'Cameon is a dual camera app to shoot vertical (9:16) and horizontal (16:9) video at the same time—front and back camera, voice teleprompter, zero watermarks.',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#app`,
      name: 'Cameon',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'MultimediaApplication',
      description:
        'Dual camera and dual orientation video recorder that captures 9:16 vertical for Reels and Shorts alongside 16:9 widescreen for YouTube in one take with zero watermarks.',
      url: siteUrl,
      downloadUrl: 'https://apps.apple.com/app/id6844909698',
      image: `${siteUrl}/images/logo.png`,
      publisher: { '@id': `${siteUrl}/#organization` },
      featureList: [
        'Simultaneous 9:16 vertical and 16:9 horizontal dual-ratio capture',
        'Front and back dual camera recording with PiP, Split Screen, and Diagonal layouts',
        'Voice-tracked teleprompter with customizable safe zones',
        'In-camera retake and clip stitching',
        '4K 60fps capture with zero watermarks',
      ],
      offers: [
        {
          '@type': 'Offer',
          name: 'Weekly',
          price: '3.99',
          priceCurrency: 'USD',
          description:
            '3 Days free trial, then $3.99/week. Portrait & landscape in one take, voice-synced teleprompter, Dual Lens, 4K & more.',
        },
        {
          '@type': 'Offer',
          name: 'Monthly',
          price: '7.99',
          priceCurrency: 'USD',
          description:
            'Popular monthly plan ($1.84/week). Portrait & landscape in one take, voice-synced teleprompter, Dual Lens, 4K & more.',
        },
        {
          '@type': 'Offer',
          name: 'Yearly',
          price: '24.99',
          priceCurrency: 'USD',
          description:
            'Best Offer yearly plan ($0.48/week). Full access to Dual Lens, 4K 60fps, voice-synced teleprompter, and all updates.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CameonLanding />
    </>
  );
}
