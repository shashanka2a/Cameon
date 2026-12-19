import type { Metadata } from 'next';
import { CameonLanding } from '@/components/CameonLanding';
import {
  buildFaqNode,
  buildOrganizationNode,
  buildPageMetadata,
  buildSoftwareApplicationNode,
  buildWebPageNode,
  buildWebSiteNode,
  FAQ_ITEMS,
} from '@/lib/seo-data';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cameon – Dual Camera & Dual Format Video Recorder',
  description:
    'Record vertical and horizontal videos simultaneously on iPhone. Capture front and back cameras together, shoot in 4K and use a voice-synced teleprompter.',
  path: '/',
  ogTitle: 'Cameon. One Take. Two Formats.',
  ogDescription:
    'Record portrait and landscape simultaneously. Capture both cameras and create content for every platform.',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path: '/',
      name: 'Cameon – Dual Camera & Dual Format Video Recorder',
      description:
        'Record vertical and horizontal videos simultaneously on iPhone and iPad, capture front and back cameras together, shoot up to 4K 60 FPS, and use an on-device voice-synced teleprompter.',
    }),
    buildSoftwareApplicationNode(),
    buildFaqNode(FAQ_ITEMS, '/'),
  ],
};

export default function Home() {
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
