import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import {
  buildBreadcrumbNode,
  buildPageMetadata,
  buildWebPageNode,
  SITE_NAME,
  SUPPORT_EMAIL,
} from '@/lib/seo-data';

const LAST_UPDATED = 'December 19, 2026';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Cameon',
  description:
    'Cameon Privacy Policy for iPhone, iPad, and web. Learn how Cameon processes camera, microphone, and photo library access locally on-device with no account required.',
  path: '/privacy',
  ogTitle: 'Privacy Policy | Cameon',
  ogDescription:
    'On-device dual-camera recording with zero video uploads, no third-party ad tracking, and clear Apple App Store privacy disclosures.',
});

const privacyBreadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ],
  '/privacy',
);

const privacySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    buildWebPageNode({
      path: '/privacy',
      name: 'Privacy Policy | Cameon',
      description:
        'Privacy Policy explaining on-device video capture, voice teleprompter audio handling, and App Store purchase disclosures for Cameon.',
      breadcrumbId: privacyBreadcrumb['@id'],
    }),
    privacyBreadcrumb,
  ],
};

const HIGHLIGHTS = [
  {
    label: 'ON-DEVICE VIDEO',
    title: 'Your footage stays on your phone',
    detail:
      'All 9:16, 16:9, and original recordings are captured, stitched, and exported locally on your device. We never upload your videos to our servers.',
  },
  {
    label: 'VOICE TELEPROMPTER',
    title: 'Audio is processed in real time',
    detail:
      'Microphone input is used only for recording your clip and pacing the voice-tracked teleprompter locally—never for profiling or AI training.',
  },
  {
    label: 'ZERO TRACKING',
    title: 'No ads. No data brokers.',
    detail:
      'Cameon does not sell personal information, serve third-party ads, or track you across other apps and websites.',
  },
] as const;

const SECTIONS = [
  {
    id: 'overview',
    number: '01',
    title: 'Who We Are & Scope',
    paragraphs: [
      'This Privacy Policy explains how Cameon (“we”, “us”, or “our”) handles information when you use the Cameon mobile application on iPhone and iPad and visit our website at cameon.shashank.store (collectively, the “Service”).',
      'Cameon is built on a privacy-by-design architecture: you do not need to create an account to record dual-ratio or dual-camera video, and your creative media remains under your direct control on your device.',
    ],
  },
  {
    id: 'permissions',
    number: '02',
    title: 'Device Permissions & Media Data We Access',
    paragraphs: [
      'To deliver core camera and teleprompter features, Cameon requests explicit iOS / Android system permissions only when needed. You can grant, limit, or revoke these permissions at any time in your device Settings.',
    ],
    bullets: [
      {
        heading: 'Camera Access',
        body: 'Used solely to preview and capture simultaneous front and back camera feeds in 9:16, 16:9, Picture-in-Picture, split-screen, and diagonal layouts. Camera frames are processed locally in real time and are never transmitted to Cameon.',
      },
      {
        heading: 'Microphone Access',
        body: 'Used solely to record audio alongside your video takes and to power on-device voice-tracked teleprompter scrolling. Cameon does not retain standalone voiceprints, transmit raw audio to external servers, or use your voice to train machine learning models.',
      },
      {
        heading: 'Photo Library & Media Storage',
        body: 'Used solely to save exported videos (watermark-free) to your device photo library or access clips you explicitly choose to stitch or review inside the app. We do not scan or index unrelated photos or videos in your library.',
      },
    ],
  },
  {
    id: 'purchases',
    number: '03',
    title: 'In-App Purchases & Subscriptions',
    paragraphs: [
      'Cameon offers a 3-day free trial on the Weekly plan ($3.99/week after trial), as well as Monthly ($7.99/month) and Yearly ($24.99/year) subscriptions. All transactions are processed directly by Apple (App Store) or Google (Google Play).',
      'We never receive or store your payment card number, billing address, or Apple/Google account credentials. We receive only non-sensitive transaction receipts or subscription status tokens required to verify and restore your Pro entitlement.',
    ],
  },
  {
    id: 'website-data',
    number: '04',
    title: 'Website Information & Support Communications',
    paragraphs: [
      'When you browse cameon.shashank.store, standard web server logs (such as IP address, browser type, and requested URL) may be temporarily processed by our hosting infrastructure strictly to deliver pages securely and prevent abuse.',
      'If you email us for support or privacy inquiries, we use your email address and message contents solely to respond to and resolve your request.',
    ],
  },
  {
    id: 'sharing',
    number: '05',
    title: 'Data Sharing, Tracking & Third Parties',
    paragraphs: [
      'Cameon does not sell, rent, or trade your personal data to third parties. We do not embed third-party advertising SDKs, and we do not track users across third-party apps or websites (no IDFA / cross-app tracking).',
      'We may disclose limited information only to trusted infrastructure providers acting strictly as data processors (such as Apple/Google for store purchase validation or essential hosting providers), or if required to comply with applicable law.',
    ],
  },
  {
    id: 'retention-rights',
    number: '06',
    title: 'Data Retention & Your Privacy Rights',
    paragraphs: [
      'Because Cameon stores your recorded videos and teleprompter scripts locally on your device, you control retention directly: deleting clips in Cameon or your Photos app, or uninstalling Cameon, permanently removes that local data from your device.',
      'Depending on where you live (including the EEA, UK, and California under GDPR / CCPA-CPRA), you have the right to request access to, correction of, or deletion of any personal information we hold (such as support emails or purchase verification records), and the right not to be discriminated against for exercising your privacy rights.',
    ],
  },
  {
    id: 'children',
    number: '07',
    title: 'Children’s Privacy',
    paragraphs: [
      'Cameon is not directed to children under the age of 13 (or the minimum digital consent age in your jurisdiction), and we do not knowingly collect personal information from children. If you believe a child has provided personal data to us through support channels, please contact us so we can promptly delete it.',
    ],
  },
  {
    id: 'changes-contact',
    number: '08',
    title: 'Policy Updates & Contact Us',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect new features or legal requirements. When we make material changes, we will update the “Last Updated” date at the top of this page and provide notice in the app where required.',
      'For any privacy questions, data access/deletion requests, or App Store compliance inquiries, please contact us at ' +
        SUPPORT_EMAIL +
        '.',
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Privacy page navigation"
        >
          <Logo priority />
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 rounded-full border border-[#4b4b47] px-5 text-sm font-medium text-[#f2efe9] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#777268] hover:bg-[#232323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
          >
            <Icon name="arrow" className="!h-4 !w-4 rotate-180" />
            Back to Cameon
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-[1000px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-12">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
            LEGAL / PRIVACY POLICY
          </p>
          <h1 className="text-[clamp(36px,5vw,60px)] font-semibold leading-[1.06] tracking-[-0.06em]">
            Privacy built for creators.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#a8a6a0]">
            Cameon is designed so your camera feeds, voice teleprompter audio,
            and exported footage stay on your device. No account required. No
            ad tracking.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.13em] text-[#b4b0a9]">
            EFFECTIVE &amp; LAST UPDATED: {LAST_UPDATED}
          </p>
        </div>

        <div className="mb-14 grid gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#363634] bg-[#232323] p-5"
            >
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
                {item.label}
              </p>
              <h2 className="mb-2 text-base font-medium tracking-[-0.02em] text-[#f2efe9]">
                {item.title}
              </h2>
              <p className="text-sm leading-6 text-[#a8a6a0]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="rounded-xl border border-[#363634] bg-[#20201f] p-6 md:p-8"
            >
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
                {section.number} —
              </p>
              <h2 className="mb-4 text-xl font-medium tracking-[-0.03em] text-[#f2efe9] md:text-2xl">
                {section.title}
              </h2>
              <div className="space-y-4 text-sm leading-7 text-[#bcbab4]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {'bullets' in section && section.bullets && (
                <ul className="mt-6 space-y-4 border-t border-[#333] pt-6">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.heading}
                      className="rounded-lg border border-[#333] bg-[#232323] p-4"
                    >
                      <h3 className="mb-1 text-sm font-semibold text-[#f2efe9]">
                        {bullet.heading}
                      </h3>
                      <p className="text-sm leading-6 text-[#a8a6a0]">
                        {bullet.body}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>

      <footer className="mx-auto max-w-[1000px] px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 font-mono text-xs text-[#a8a6a0]">
          <span>
            © {new Date().getFullYear()} CAMEON. MADE FOR YOUR POINT OF VIEW.
          </span>
          <div className="flex flex-wrap gap-6 font-sans text-sm text-[#c2beb6]">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/support" className="hover:text-white">
              Support
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <a
              href="mailto:jagannathamshashank@gmail.com"
              className="hover:text-white"
            >
              jagannathamshashank@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
