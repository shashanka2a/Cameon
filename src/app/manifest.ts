import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cameon — Dual Camera & Dual Format Video Recorder',
    short_name: 'Cameon',
    description:
      'Record vertical 9:16 and horizontal 16:9 videos simultaneously on iPhone and iPad. Capture front and back cameras together, shoot up to 4K 60 FPS, and use a voice-synced teleprompter.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080808',
    theme_color: '#080808',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
