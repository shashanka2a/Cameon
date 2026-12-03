import { CameonLanding } from '@/components/CameonLanding';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cameon.app';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Cameon',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'MultimediaApplication',
  description:
    'Capture 9:16 vertical and 16:9 widescreen video simultaneously in one take. Dual-camera creator app with voice-tracked teleprompter, retake stitching, and zero watermarks.',
  url: siteUrl,
  image: `${siteUrl}/images/cameon-logo.jpg`,
  offers: [
    {
      '@type': 'Offer',
      name: 'Free Forever',
      price: '0',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Pro Yearly',
      price: '14.99',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Lifetime',
      price: '29.99',
      priceCurrency: 'USD',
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
