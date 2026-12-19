import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cameon.xyz';
const siteTitle = 'Cameon – Dual Camera & Dual Format Video Recorder';
const siteDescription =
  'Record vertical and horizontal videos simultaneously on iPhone. Capture front and back cameras together, shoot in 4K and use a voice-synced teleprompter.';
const socialTitle = 'Cameon. One Take. Two Formats.';
const socialDescription =
  'Record portrait and landscape simultaneously. Capture both cameras and create content for every platform.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Cameon',
  },
  description: siteDescription,
  applicationName: 'Cameon',
  authors: [{ name: 'Cameon' }],
  creator: 'Cameon',
  publisher: 'Cameon',
  category: 'Photography & Video',
  itunes: {
    appId: '6844909698',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${siteUrl}/`,
    siteName: 'Cameon',
    title: socialTitle,
    description: socialDescription,
    images: [
      {
        url: `${siteUrl}/cameon-og.jpg`,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Cameon recording vertical and horizontal videos from a single take.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: socialTitle,
    description: socialDescription,
    images: [
      {
        url: `${siteUrl}/cameon-og.jpg`,
        alt: 'Cameon recording vertical and horizontal videos from a single take.',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080808',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#1a1a1a] font-sans text-[#f2efe9] antialiased selection:bg-[#e63946] selection:text-white">
        {children}
      </body>
    </html>
  );
}
