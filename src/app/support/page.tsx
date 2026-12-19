import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildPageMetadata,
  buildWebPageNode,
  SITE_NAME,
  SUPPORT_EMAIL,
} from '@/lib/seo-data';

export const metadata: Metadata = buildPageMetadata({
  title: 'Support | Cameon',
  description:
    'Get help with Cameon — Dual Camera App for iPhone and iPad. Contact jagannathamshashank@gmail.com and find answers on restoring purchases, canceling subscriptions, and supported devices.',
  path: '/support',
  ogTitle: 'Support | Cameon',
  ogDescription:
    'Support, contact details, and troubleshooting FAQs for Cameon on iPhone and iPad.',
});

const SUPPORT_FAQS = [
  {
    id: 'restore-purchases',
    question: 'How do I restore purchases?',
    answer:
      'Make sure your device is signed in with the same Apple ID (or Google account) used for your original purchase. Open Cameon, open Plans, and tap Restore Purchases. Your Weekly, Monthly, or Yearly subscription access will unlock automatically without charging you again.',
  },
  {
    id: 'cancel-subscription',
    question: 'How do I cancel a subscription?',
    answer:
      'Subscriptions are managed through Apple or Google. On iPhone or iPad, open the Settings app → tap your name at the top → Subscriptions → Cameon → Cancel Subscription. On Android, open Google Play → Profile icon → Payments & subscriptions → Subscriptions → Cameon → Cancel subscription. Deleting the app does not cancel an active subscription.',
  },
  {
    id: 'supported-iphones',
    question: 'Which iPhones support simultaneous front and back recording?',
    answer:
      'Simultaneous front and back (MultiCam) video capture requires Apple hardware multi-camera support, available on iPhone XS, iPhone XS Max, iPhone XR, iPhone 11 series, iPhone 12 series, iPhone 13 series, iPhone 14 series, iPhone 15 series, iPhone 16 series, and newer (plus iPad Pro models with A12X/M-series chips) running iOS 13 or later. Earlier devices still support single-camera 9:16 + 16:9 dual-ratio recording, teleprompter, and retake stitching.',
  },
  {
    id: 'where-videos-saved',
    question: 'Where are my videos saved and do exports have watermarks?',
    answer:
      'All recordings are processed locally and saved directly to your device Photos library when you export. Every export—including 9:16 vertical, 16:9 widescreen, and stitched takes—is 100% watermark-free across all plans and during your 3-day free trial.',
  },
  {
    id: 'permissions-issue',
    question: 'Camera, microphone, or Photos access is not working—how do I fix it?',
    answer:
      'Open your device Settings → Cameon (or Settings → Apps → Cameon on Android) and ensure Camera, Microphone, and Photos access are enabled. If Voice Sync teleprompter scrolling is paused during capture, check that Microphone permission is allowed.',
  },
] as const;

const supportBreadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Support', path: '/support' },
  ],
  '/support',
);

const supportFaqSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    buildWebPageNode({
      path: '/support',
      name: 'Support | Cameon',
      description:
        'Support contact details, subscription management guidance, and iPhone/iPad device compatibility FAQs for Cameon.',
      breadcrumbId: supportBreadcrumb['@id'],
    }),
    supportBreadcrumb,
    buildFaqNode(
      SUPPORT_FAQS.map(({ question, answer }) => ({ question, answer })),
      '/support',
    ),
  ],
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] font-sans text-[#f2efe9] selection:bg-[#e63946] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(supportFaqSchema) }}
      />

      <header className="sticky top-0 z-40 border-b border-[#333] bg-[#1a1a1a]/95 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-21 max-w-[1328px] items-center justify-between px-6 lg:px-10"
          aria-label="Support page navigation"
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
            CAMEON APP SUPPORT
          </p>
          <h1 className="text-[clamp(36px,5vw,60px)] font-semibold leading-[1.06] tracking-[-0.06em]">
            Cameon Support
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#a8a6a0]">
            Cameon is a dual-camera video app for iOS and Android that lets you
            record 9:16 vertical and 16:9 widescreen video simultaneously in one
            take—complete with front + back layouts, a voice-tracked
            teleprompter, retake stitching, and zero watermarks.
          </p>
        </div>

        <section
          aria-label="Contact support"
          className="mb-14 rounded-xl border border-[#e63946]/60 bg-[#232323] p-6 md:p-8"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
            DIRECT CONTACT
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.03em] text-[#f2efe9]">
            Need help with Cameon?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#a8a6a0]">
            Email us anytime with bug reports, subscription or restore questions,
            or device compatibility feedback. Include your device model and iOS /
            Android version so we can help quickly.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Cameon%20App%20Support`}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#f2efe9] px-6 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
            >
              <span>Email {SUPPORT_EMAIL}</span>
              <Icon name="arrow" className="!h-4 !w-4" />
            </a>
            <span className="font-mono text-xs text-[#a8a6a0]">
              TYPICAL RESPONSE: WITHIN 1–2 BUSINESS DAYS
            </span>
          </div>
        </section>

        <section aria-label="Support frequently asked questions">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
            COMMON QUESTIONS
          </p>
          <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em] text-[#f2efe9] md:text-3xl">
            Troubleshooting &amp; Billing FAQs
          </h2>
          <div className="space-y-4">
            {SUPPORT_FAQS.map((item, idx) => (
              <article
                key={item.id}
                id={item.id}
                className="rounded-xl border border-[#363634] bg-[#20201f] p-6"
              >
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
                  0{idx + 1} —
                </p>
                <h3 className="text-lg font-medium tracking-[-0.02em] text-[#f2efe9]">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#bcbab4]">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>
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
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
