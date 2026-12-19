import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FeaturePageShell } from '@/components/FeaturePageShell';
import { TrackedAppStoreLink } from '@/components/TrackedLinks';
import { Icon } from '@/components/Icons';
import {
  APP_STORE_URL,
  buildBreadcrumbNode,
  buildFaqNode,
  buildPageMetadata,
  buildWebPageNode,
  SITE_IDS,
  SITE_NAME,
  type FaqItem,
} from '@/lib/seo-data';

const PAGE_PATH = '/voice-teleprompter';
const PAGE_TITLE = 'Voice-Synced Teleprompter for iPhone | Cameon';
const PAGE_DESCRIPTION =
  'Read scripts smoothly on camera with Cameon’s voice-synced teleprompter for iPhone and iPad. On-device audio pacing, adjustable font size, opacity, scroll speed, and frame safe zones.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription:
    'Look directly into the camera lens while Cameon scrolls your script in sync with your voice—processed entirely on device.',
});

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Write or Paste Your Script',
    body: 'Open Cameon’s teleprompter panel right inside the camera viewfinder—no second monitor, external glass rig, or account required.',
  },
  {
    number: '02',
    title: 'Tune Size, Opacity & Safe Zones',
    body: 'Adjust typography size, background opacity, and overlay positioning close to the lens while checking 9:16 and 16:9 safe framing guides.',
  },
  {
    number: '03',
    title: 'Speak at Your Natural Cadence',
    body: 'Voice sync advances lines as you speak and waits when you pause, emphasize a takeaway, or ad-lib a thought.',
  },
  {
    number: '04',
    title: 'Save Watermark-Free Takes',
    body: 'Pair scripted delivery with Single Lens, Dual Lens 9:16 + 16:9, or Front/Back recording and save locally without watermarks.',
  },
] as const;

const TELEPROMPTER_FAQS: FaqItem[] = [
  {
    question: 'Does Cameon’s teleprompter automatically follow my voice?',
    answer:
      'Yes. Cameon’s built-in voice-synced teleprompter paces scrolling as you speak, or lets you switch to manual scrolling speed whenever you prefer a fixed tempo.',
  },
  {
    question: 'Are my voice audio and scripts uploaded to the cloud?',
    answer:
      'No. Cameon runs microphone audio processing for voice-synced scrolling locally on your iPhone or iPad and does not retain voiceprints or upload your footage.',
  },
  {
    question: 'Can I customize text size and transparency inside the overlay?',
    answer:
      'Yes. You can adjust teleprompter font size, overlay opacity, and scrolling speed directly above the live camera preview.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Voice-Synced Teleprompter', path: PAGE_PATH },
  ],
  PAGE_PATH,
);

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      breadcrumbId: breadcrumb['@id'],
    }),
    breadcrumb,
    { '@id': SITE_IDS.app },
    buildFaqNode(TELEPROMPTER_FAQS, PAGE_PATH),
  ],
};

export default function VoiceTeleprompterPage() {
  return (
    <FeaturePageShell
      featureKey="voice-teleprompter"
      breadcrumbLabel="Voice-Synced Teleprompter"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-[#c6c3bd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
            ON-DEVICE SCRIPT TELEPROMPTER
          </p>
          <h1 className="text-[clamp(36px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.06em]">
            A Teleprompter That Follows Your Voice
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#c8c5be]">
            Keep natural eye contact with the camera lens without memorizing
            paragraphs or fighting fixed-speed scrolling timers. Cameon paces
            your script with your speech locally on device.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <TrackedAppStoreLink
              href={APP_STORE_URL}
              location="teleprompter_hero"
              secondaryEvent="feature_cta_click"
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f2efe9] px-6 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Download on the App Store
              <Icon name="arrow" className="!h-4 !w-4" />
            </TrackedAppStoreLink>
            <Link
              href="/record-vertical-and-horizontal-video"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4b4b47] px-5 text-sm font-medium text-[#f2efe9] transition-colors hover:border-[#777268] hover:bg-[#232323]"
            >
              Combine with 9:16 + 16:9 Capture
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          <div className="overflow-hidden rounded-[34px] border border-[#3d3d3a] bg-[#0d0d0d] p-2 shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/cameon-voice-teleprompter.webp"
              alt="Cameon talking-head camera viewfinder displaying a floating voice-synced teleprompter card near the lens"
              width={720}
              height={1048}
              priority
              sizes="(max-width: 768px) 80vw, 320px"
              className="h-auto w-full rounded-[26px]"
            />
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 rounded-2xl border border-[#32322f] bg-[#20201f] p-7 md:grid-cols-2 md:p-9">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
            TUTORIALS &amp; TALKING-HEAD VIDEO
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
            Built for Educators, Reviewers, and Solo Creators
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#c4c1ba]">
            Traditional auto-scroll timers force you to rush if you elaborate
            or pause mid-take. Cameon listens directly on your device so text
            highlights follow your spoken pace, letting tutorials, product
            reviews, founder updates, and scripted hooks feel conversational.
          </p>
        </div>
        <div className="space-y-3 rounded-xl border border-[#363634] bg-[#232323] p-5">
          <h3 className="text-base font-medium text-[#f2efe9]">
            Script &amp; Camera Controls in One Interface
          </h3>
          <ul className="space-y-2.5 text-sm leading-6 text-[#c4c1ba]">
            <li className="flex items-start gap-2.5">
              <Icon name="check" className="!mt-0.5 !h-4 !w-4 text-[#e63946]" />
              <span>
                Adjustable script font size, panel opacity, and manual or voice
                scrolling speed.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="check" className="!mt-0.5 !h-4 !w-4 text-[#e63946]" />
              <span>
                Positioned near the front camera lens so your gaze stays
                centered and natural.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="check" className="!mt-0.5 !h-4 !w-4 text-[#e63946]" />
              <span>
                Works with on-device audio processing, up to 4K 60 FPS video,
                and external microphones.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
          PRACTICAL SETUP
        </p>
        <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          How to Film Scripted Videos with Cameon
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#32322f] bg-[#20201f] p-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
                STEP {step.number}
              </p>
              <h3 className="mt-2 text-base font-medium text-[#f2efe9]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#b3b0a9]">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid items-center gap-8 rounded-2xl border border-[#32322f] bg-[#20201f] p-7 lg:grid-cols-[1.15fr_0.85fr] lg:p-9">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
            ON-DEVICE PRIVACY + PRO EXPOSURE
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
            Pro Controls Without Cloud Uploads
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#c4c1ba]">
            Pair your teleprompter script with up to 4K 60 FPS video capture on
            supported iPhone and iPad models, fine-tune exposure, ISO, shutter
            speed, and white balance, and connect an external microphone—all
            processed locally with zero watermarks.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[260px]">
          <div className="overflow-hidden rounded-[32px] border border-[#3d3d3a] bg-[#0d0d0d] p-2">
            <Image
              src="/images/cameon-4k-camera-controls.webp"
              alt="Cameon iPhone viewfinder showing 4K 60 FPS controls, grid lines, and lens options"
              width={720}
              height={1377}
              loading="lazy"
              sizes="(max-width: 768px) 80vw, 260px"
              className="h-auto w-full rounded-[24px]"
            />
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          Voice Teleprompter FAQs
        </h2>
        <div className="space-y-3">
          {TELEPROMPTER_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-[#363634] bg-[#232323] p-6"
            >
              <h3 className="text-base font-medium text-[#f2efe9]">
                {faq.question}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-[#c4c1ba]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </FeaturePageShell>
  );
}
