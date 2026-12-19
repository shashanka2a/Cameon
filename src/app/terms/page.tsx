import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import {
  buildBreadcrumbNode,
  buildPageMetadata,
  buildWebPageNode,
  SITE_NAME,
} from '@/lib/seo-data';

const LAST_UPDATED = 'December 19, 2026';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use | Cameon',
  description:
    'Cameon Terms of Use for iPhone, iPad, and web. Covers creator content ownership, Free HD starter access, Weekly ($3.99/week with 3-day free trial), Monthly ($7.99/month) & Yearly ($24.99/year) subscriptions.',
  path: '/terms',
  ogTitle: 'Terms of Use | Cameon',
  ogDescription:
    'You own 100% of what you film. Plain-language terms and Apple App Store subscription disclosures for Cameon.',
});

const termsBreadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Terms of Use', path: '/terms' },
  ],
  '/terms',
);

const termsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    buildWebPageNode({
      path: '/terms',
      name: 'Terms of Use | Cameon',
      description:
        'Terms of Use for Cameon covering creator content ownership and App Store auto-renewing subscriptions.',
      breadcrumbId: termsBreadcrumb['@id'],
    }),
    termsBreadcrumb,
  ],
};

const HIGHLIGHTS = [
  {
    label: 'CREATOR OWNERSHIP',
    title: 'You own 100% of your footage',
    detail:
      'Cameon claims no ownership or license over the 9:16, 16:9, or stitched videos you capture and export.',
  },
  {
    label: 'TRANSPARENT BILLING',
    title: '3-day free trial. Cancel anytime.',
    detail:
      'Weekly ($3.99/week after 3-day trial), Monthly ($7.99/month), and Yearly ($24.99/year) renew via Apple App Store or Google Play unless canceled 24 hours before renewal.',
  },
  {
    label: 'ON-DEVICE TOOLS',
    title: 'Zero watermarks on any plan',
    detail:
      'Export clean footage across all plans and trials while respecting local privacy, recording, and copyright laws.',
  },
] as const;

const SECTIONS = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of These Terms',
    paragraphs: [
      'By downloading, installing, or using the Cameon mobile application on iPhone or iPad, or visiting cameon.shashank.store (collectively, the “Service”), you agree to be bound by these Terms of Use (“Terms”) and our Privacy Policy.',
      'If you do not agree to these Terms, do not access or use the Service. You must be at least 13 years old (or the minimum age of digital consent in your jurisdiction) to use Cameon.',
    ],
  },
  {
    id: 'license',
    number: '02',
    title: 'License to Use Cameon',
    paragraphs: [
      'Subject to your compliance with these Terms, Cameon grants you a limited, non-exclusive, non-transferable, revocable license to download and use the Cameon app on devices you own or control for personal or commercial video creation.',
      'You may not copy, modify, reverse engineer, decompile, distribute, sell, or lease any part of the Cameon software except as expressly permitted by applicable law.',
    ],
  },
  {
    id: 'your-content',
    number: '03',
    title: 'Your Content & Creator Rights',
    paragraphs: [
      'You retain full ownership and all intellectual property rights in any videos, audio, teleprompter scripts, and other content you record or import using Cameon (“User Content”).',
      'Because Cameon records and processes video locally on your device, we do not host, monitor, or claim any license to distribute your User Content. You are solely responsible for your User Content and for ensuring you have any required permissions or consent from people appearing in your recordings.',
    ],
  },
  {
    id: 'subscriptions',
    number: '04',
    title: 'Plans, Subscriptions & Billing',
    paragraphs: [
      'Cameon offers auto-renewing subscriptions with full access to portrait & landscape capture in one take, voice-synced teleprompter, Dual Lens, and 4K recording: Weekly ($3.99/week with a 3-day free trial), Monthly ($7.99/month, $1.84/week), and Yearly ($24.99/year, $0.48/week).',
    ],
    bullets: [
      {
        heading: 'Store Payment & Renewal',
        body: 'Payment is charged to your Apple ID or Google Play account at confirmation of purchase. Subscriptions automatically renew at the same price and period unless auto-renew is turned off at least 24 hours before the end of the current billing period.',
      },
      {
        heading: 'Managing & Canceling Subscriptions',
        body: 'You can manage or cancel your subscription at any time in your Apple App Store or Google Play account settings after purchase. Deleting the Cameon app does not cancel an active store subscription.',
      },
      {
        heading: 'Refunds & Price Changes',
        body: 'Refund requests are handled directly by Apple or Google in accordance with their respective store policies. If subscription pricing changes, we will provide advance notice through the store as required.',
      },
    ],
  },
  {
    id: 'acceptable-use',
    number: '05',
    title: 'Acceptable Use & Recording Laws',
    paragraphs: [
      'You agree to use Cameon responsibly and in compliance with all applicable local, national, and international laws—including privacy, wiretapping/two-party recording consent, and intellectual property regulations.',
      'You may not use the Service to violate the rights of others, bypass technical protections, or engage in unlawful surveillance or harassment.',
    ],
  },
  {
    id: 'store-terms',
    number: '06',
    title: 'Apple App Store & Google Play Disclosures',
    paragraphs: [
      'These Terms are between you and Cameon only, not Apple Inc. (“Apple”) or Google LLC (“Google”). Cameon—not Apple or Google—is solely responsible for the Cameon app, its content, maintenance, support, and any product claims.',
      'For apps downloaded from the Apple App Store, your license is limited to Apple-branded products running iOS/iPadOS as permitted by the Apple Media Services Terms and Conditions. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.',
    ],
  },
  {
    id: 'disclaimers',
    number: '07',
    title: 'Disclaimers & Limitation of Liability',
    paragraphs: [
      'The Service is provided on an “AS IS” and “AS AVAILABLE” basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement. Hardware capabilities such as simultaneous multi-camera recording and 4K 60fps capture depend on your device model and OS version.',
      'To the maximum extent permitted by law, Cameon shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, footage, or profits arising out of your use of the Service. Always back up important recordings to your device library or cloud storage.',
    ],
  },
  {
    id: 'changes-contact',
    number: '08',
    title: 'Changes & Contact Information',
    paragraphs: [
      'We may update these Terms from time to time. Continued use of Cameon after updated Terms are posted constitutes acceptance of the revised Terms.',
      'Questions about these Terms or your Cameon subscription? Contact us at jagannathamshashank@gmail.com.',
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
      />
      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Terms page navigation"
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
            LEGAL / TERMS OF USE
          </p>
          <h1 className="text-[clamp(36px,5vw,60px)] font-semibold leading-[1.06] tracking-[-0.06em]">
            Creator-first terms.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#a8a6a0]">
            Plain-language terms for using Cameon on iOS, Android, and the web—you
            own everything you film, with clear App Store &amp; Google Play
            subscription rules.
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
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <a href="mailto:jagannathamshashank@gmail.com" className="hover:text-white">
              jagannathamshashank@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
