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
        url: `${siteUrl}/images/cameon-logo.jpg`,
        width: 1024,
        height: 1024,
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
      image: `${siteUrl}/images/cameon-logo.jpg`,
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
          name: 'Free Forever',
          price: '0',
          priceCurrency: 'USD',
          description:
            '1080p dual-ratio capture, front and back camera recording, and zero watermarks.',
        },
        {
          '@type': 'Offer',
          name: 'Pro Monthly',
          price: '7.99',
          priceCurrency: 'USD',
          description:
          '4K capture up to 60fps, voice-tracked teleprompter, and all pro creator tools billed monthly.',
        },
        {
          '@type': 'Offer',
          name: 'Pro Yearly',
          price: '59',
          priceCurrency: 'USD',
          description:
          'Full Pro toolkit and all future feature updates billed annually.',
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
