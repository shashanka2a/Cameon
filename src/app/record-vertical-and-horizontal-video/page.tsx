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

const PAGE_PATH = '/record-vertical-and-horizontal-video';
const PAGE_TITLE = 'Record Vertical and Horizontal Video at Once | Cameon';
const PAGE_DESCRIPTION =
  'Learn how to record 9:16 vertical and 16:9 horizontal video simultaneously on iPhone and iPad in one take with Cameon—ready for YouTube, Reels, Shorts, and TikTok without cropping compromise.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription:
    'Capture clean 9:16 vertical video and 16:9 horizontal video at the same time from a single take on iPhone and iPad.',
});

const STEPS = [
  {
    number: '01',
    title: 'Select Dual Lens Mode',
    body: 'Open Cameon and tap Dual Lens at the bottom of the viewfinder to enable simultaneous portrait (9:16) and landscape (16:9) capture pills.',
  },
  {
    number: '02',
    title: 'Preview Both Crops While Framing',
    body: 'Use the floating 9:16 and 16:9 live previews and swap icon inside the viewfinder to make sure speakers and key action stay framed cleanly in both orientations.',
  },
  {
    number: '03',
    title: 'Press Record Once',
    body: 'Shoot at HD or up to 4K 60 FPS on supported devices without stopping to rotate your iPhone or iPad or repeat the scene for a second platform.',
  },
  {
    number: '04',
    title: 'Save Clean Files Locally',
    body: 'Review clips inside Saved Recordings and export vertical 9:16 and horizontal 16:9 videos directly to Photos without watermarks.',
  },
] as const;

const COMPARISON_ROWS = [
  {
    topic: 'Framing visibility while filming',
    cameon: 'Live simultaneous 9:16 and 16:9 previews ensure your subject fits both frames before you cut.',
    cropping: 'You only see one framing grid while shooting and risk cutting off edges later.',
  },
  {
    topic: 'Resolution & composition',
    cameon: 'Dedicated 9:16 and 16:9 captures preserve deliberate composition for each screen.',
    cropping: 'Pillarboxing or tight center-punching 16:9 into 9:16 discards 68% of horizontal pixels.',
  },
  {
    topic: 'Multi-platform delivery speed',
    cameon: 'One performance feeds YouTube, Instagram Reels, YouTube Shorts, and TikTok immediately.',
    cropping: 'Requires manual keyframing, pan-and-scan keyframes, or filming the scene twice.',
  },
] as const;

const DUAL_FORMAT_FAQS: FaqItem[] = [
  {
    question:
      'Can I record 9:16 and 16:9 video in one take without rotating my iPhone?',
    answer:
      'Yes. In Cameon Dual Lens mode, you hold your iPhone or iPad naturally and preview both vertical 9:16 and horizontal 16:9 framings simultaneously while recording.',
  },
  {
    question: 'Does dual-format capture add any watermark or require an account?',
    answer:
      'No. Cameon processes recordings locally on your device, requires no account sign-in, and saves all exports without a watermark.',
  },
  {
    question: 'Which platforms benefit most from simultaneous 9:16 + 16:9 video?',
    answer:
      'Creators publishing long-form YouTube videos, podcasts, product demos, or tutorials in 16:9 while posting vertical clips to Instagram Reels, TikTok, and YouTube Shorts save an entire extra take and post-production pass.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Record Vertical & Horizontal Video', path: PAGE_PATH },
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
    buildFaqNode(DUAL_FORMAT_FAQS, PAGE_PATH),
  ],
};

export default function DualFormatLandingPage() {
  return (
    <FeaturePageShell
      featureKey="record-vertical-and-horizontal-video"
      breadcrumbLabel="Dual Format 9:16 + 16:9"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-[#c6c3bd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
            DUAL-FORMAT VIDEO RECORDER
          </p>
          <h1 className="text-[clamp(36px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.06em]">
            Record Vertical and Horizontal Video at the Same Time
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#c8c5be]">
            Stop filming every scene twice or fighting aggressive timeline crops.
            Cameon captures vertical 9:16 video for Reels, TikTok, and Shorts
            alongside 16:9 widescreen video for YouTube in one continuous take.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <TrackedAppStoreLink
              href={APP_STORE_URL}
              location="dual_format_hero"
              secondaryEvent="feature_cta_click"
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f2efe9] px-6 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Download on the App Store
              <Icon name="arrow" className="!h-4 !w-4" />
            </TrackedAppStoreLink>
            <Link
              href="/dual-camera-iphone"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4b4b47] px-5 text-sm font-medium text-[#f2efe9] transition-colors hover:border-[#777268] hover:bg-[#232323]"
            >
              Explore Front &amp; Back Camera
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          <div className="overflow-hidden rounded-[34px] border border-[#3d3d3a] bg-[#0d0d0d] p-2 shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/cameon-dual-format-recording.webp"
              alt="Cameon Dual Lens viewfinder capturing simultaneous 9:16 vertical and 16:9 horizontal video previews on iPhone"
              width={720}
              height={1377}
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
            9:16 + 16:9 WORKFLOW
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.04em] text-[#f2efe9] md:text-3xl">
            How Dual-Format Recording Works
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#c4c1ba]">
            When filming traditionally, horizontal widescreen leaves social
            feeds stretched or clipped, while portrait recording limits your
            YouTube and desktop framing. Cameon monitors both target aspect ratios
            inside one live viewfinder so you deliver vertical 9:16 and
            horizontal 16:9 videos cleanly from one take.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#363634] bg-[#232323] p-5">
            <p className="font-mono text-xs text-[#e63946]">9:16 PORTRAIT</p>
            <h3 className="mt-2 text-base font-medium text-[#f2efe9]">
              Reels, TikTok &amp; Shorts
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-[#a8a6a0]">
              Full-height vertical composition framed intentionally during
              capture—no rushed pan-and-scan keyframes.
            </p>
          </div>
          <div className="rounded-xl border border-[#363634] bg-[#232323] p-5">
            <p className="font-mono text-xs text-[#e63946]">16:9 LANDSCAPE</p>
            <h3 className="mt-2 text-base font-medium text-[#f2efe9]">
              YouTube &amp; Widescreen
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-[#a8a6a0]">
              Clean widescreen framing with room for graphics, B-roll pacing, and
              desktop playback alongside vertical cuts.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
          STEP-BY-STEP INSTRUCTIONS
        </p>
        <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          How to Record 9:16 and 16:9 in One Take
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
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
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
            RECORDING VS CROPPING
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
            Why Dual-Format Capture Beats Cropping Later
          </h2>
          <div className="mt-6 space-y-4">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.topic}
                className="rounded-xl border border-[#353532] bg-[#181817] p-4"
              >
                <h3 className="text-sm font-semibold text-[#f2efe9]">
                  {row.topic}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#c4c1ba]">
                  <span className="font-mono text-xs uppercase text-[#7be0ab]">
                    Cameon Dual Format:{' '}
                  </span>
                  {row.cameon}
                </p>
                <p className="mt-1 text-sm leading-6 text-[#a8a6a0]">
                  <span className="font-mono text-xs uppercase text-[#9b9890]">
                    Post Cropping:{' '}
                  </span>
                  {row.cropping}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[290px]">
          <div className="overflow-hidden rounded-[32px] border border-[#3d3d3a] bg-[#0d0d0d] p-2">
            <Image
              src="/images/cameon-recording-library.webp"
              alt="Cameon Saved Recordings library organizing Dual, Single, and Front/Back takes with resolution metadata"
              width={720}
              height={1033}
              loading="lazy"
              sizes="(max-width: 768px) 80vw, 290px"
              className="h-auto w-full rounded-[24px]"
            />
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          Dual-Format Recording FAQs
        </h2>
        <div className="space-y-3">
          {DUAL_FORMAT_FAQS.map((faq) => (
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
