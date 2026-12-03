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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cameon.app';
const siteTitle =
  'Cameon - Dual Camera App | Record Vertical & Horizontal Video';
const siteDescription =
  'Cameon is a dual camera app to shoot vertical (9:16) and horizontal (16:9) video at the same time—front and back camera, voice teleprompter, zero watermarks.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Cameon',
  },
  description: siteDescription,
  applicationName: 'Cameon',
  keywords: [
    'Cameon',
    'dual camera app',
    'shoot vertical and horizontal at the same time',
    '9:16 and 16:9 video recorder',
    'front and back camera app',
    'dual orientation camera',
    'voice teleprompter camera',
    'no watermark dual camera',
    'YouTube and Reels camera',
    'split screen video recorder',
  ],
  authors: [{ name: 'Cameon' }],
  creator: 'Cameon',
  publisher: 'Cameon',
  category: 'Photography & Video',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Cameon',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/images/cameon-logo.jpg',
        width: 1024,
        height: 1024,
        alt: 'Cameon chameleon camera lens logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/images/cameon-logo.jpg'],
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
  themeColor: '#1a1a1a',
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
