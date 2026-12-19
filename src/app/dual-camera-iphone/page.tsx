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

const PAGE_PATH = '/dual-camera-iphone';
const PAGE_TITLE = 'Record Front and Back Cameras on iPhone | Cameon';
const PAGE_DESCRIPTION =
  'Record front and back cameras simultaneously on iPhone and iPad with Cameon. Use picture-in-picture, split screen, or diagonal layouts and switch lenses live.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription:
    'Capture both your expression and the action in front of you in picture-in-picture, split screen, or diagonal layouts.',
});

const USE_CASES = [
  {
    tag: 'REACTION VIDEOS',
    title: 'Commentaries & Watch-Along Reactions',
    body: 'Film real-time reactions alongside the scene or event in front of you in synchronized dual video without syncing two separate camera rolls afterward.',
  },
  {
    tag: 'TRAVEL VLOGGING',
    title: 'Places and Perspective in One Frame',
    body: 'Keep viewers looking at landmarks, hikes, and city streets while keeping your commentary on camera in Picture-in-Picture or Split Screen.',
  },
  {
    tag: 'INTERVIEWS & DEMOS',
    title: 'Side-by-Side Conversations',
    body: 'Run balanced Split Screen or Diagonal layouts during street interviews, studio product walkthroughs, and two-perspective storytelling.',
  },
] as const;

const COMPATIBLE_DEVICES = [
  'iPhone 16 series, iPhone 15 series, iPhone 14 series, iPhone 13 series, and iPhone 12 series',
  'iPhone 11 series, iPhone XS, iPhone XS Max, and iPhone XR running iOS 13 or later',
  'Supported iPad Pro models (A12X / M-series chips and newer) running iPadOS',
] as const;

const DUAL_CAMERA_FAQS: FaqItem[] = [
  {
    question: 'Can I switch the main camera feed while filming Front/Back?',
    answer:
      'Yes. Tap the swap toggle in Front/Back mode to flip which camera appears full frame and which sits inside your Picture-in-Picture window or split panel.',
  },
  {
    question: 'Which iPhones support simultaneous front and back recording?',
    answer:
      'Simultaneous front and back multi-camera capture works on iPhone XS, XS Max, XR, and all iPhone 11 through iPhone 16 series and newer models, as well as supported iPad Pro hardware running iOS/iPadOS 13 or later.',
  },
  {
    question: 'Which dual-camera layouts are supported?',
    answer:
      'Cameon offers Picture-in-Picture (PiP), Split Screen, and Diagonal multi-camera layouts so you can frame reaction clips or side-by-side stories natively.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Front & Back Dual Camera', path: PAGE_PATH },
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
    buildFaqNode(DUAL_CAMERA_FAQS, PAGE_PATH),
  ],
};

export default function DualCameraIphonePage() {
  return (
    <FeaturePageShell
      featureKey="dual-camera-iphone"
      breadcrumbLabel="Front & Back Dual Camera"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-[#c6c3bd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e63946]" />
            FRONT &amp; BACK MULTI-CAMERA
          </p>
          <h1 className="text-[clamp(36px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.06em]">
            Record Front and Back Cameras Simultaneously
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#c8c5be]">
            Tell both sides of the story at the exact same moment. Cameon runs
            your front TrueDepth and rear camera sensors together with live
            Picture-in-Picture, split screen, and diagonal framing.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <TrackedAppStoreLink
              href={APP_STORE_URL}
              location="dual_camera_hero"
              secondaryEvent="feature_cta_click"
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f2efe9] px-6 text-sm font-semibold text-[#1a1a1a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Download on the App Store
              <Icon name="arrow" className="!h-4 !w-4" />
            </TrackedAppStoreLink>
            <Link
              href="/voice-teleprompter"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4b4b47] px-5 text-sm font-medium text-[#f2efe9] transition-colors hover:border-[#777268] hover:bg-[#232323]"
            >
              Pair with Voice Teleprompter
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          <div className="overflow-hidden rounded-[34px] border border-[#3d3d3a] bg-[#0d0d0d] p-2 shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/cameon-front-back-camera.webp"
              alt="Cameon Front/Back camera mode showing Picture-in-Picture layout selector and live camera swap control on iPhone"
              width={720}
              height={997}
              priority
              sizes="(max-width: 768px) 80vw, 320px"
              className="h-auto w-full rounded-[26px]"
            />
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-4 md:grid-cols-3">
        {USE_CASES.map((item) => (
          <article
            key={item.tag}
            className="rounded-2xl border border-[#32322f] bg-[#20201f] p-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
              {item.tag}
            </p>
            <h2 className="mt-2.5 text-lg font-medium text-[#f2efe9]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#b3b0a9]">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-14 grid items-center gap-8 rounded-2xl border border-[#32322f] bg-[#20201f] p-7 lg:grid-cols-[0.9fr_1.1fr] lg:p-9">
        <div className="mx-auto w-full max-w-[340px]">
          <div className="overflow-hidden rounded-[26px] border border-[#3d3d3a] bg-[#0d0d0d] p-2">
            <Image
              src="/images/cameon-dual-camera-split-ipad.webp"
              alt="Cameon iPad interface showing simultaneous front and back cameras in a 50/50 split-screen view"
              width={720}
              height={815}
              loading="lazy"
              sizes="(max-width: 768px) 85vw, 340px"
              className="h-auto w-full rounded-[18px]"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#e63946]">
            FLEXIBLE MULTI-CAM COMPOSITIONS
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
            Picture-in-Picture, Split Screen &amp; Diagonal Layouts
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#c4c1ba]">
            Choose the composition that matches your story without post-production
            keyframing: keep your reaction tucked into a rounded Picture-in-Picture
            window, divide the frame 50/50 in Split Screen for equal focus, or
            use a Diagonal layout for dynamic travel and sports takes.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#c4c1ba]">
            Need to bring the rear landscape or the front commentary forward?
            Tap the live Swap control to flip active feeds in a single tap.
          </p>
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-[#363634] bg-[#232323] p-7 md:p-9">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.13em] text-[#a8a6a0]">
          HARDWARE COMPATIBILITY
        </p>
        <h2 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          Compatible iPhone and iPad Models
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c4c1ba]">
          Simultaneous front and back video capture relies on Apple MultiCam
          camera pipeline support. Frame-rate and 4K recording options depend on
          your specific device generation and active recording mode.
        </p>
        <ul className="mt-5 space-y-2.5">
          {COMPATIBLE_DEVICES.map((deviceLine) => (
            <li
              key={deviceLine}
              className="flex items-start gap-2.5 text-sm leading-6 text-[#e4e1d9]"
            >
              <Icon name="check" className="!mt-0.5 !h-4 !w-4 text-[#e63946]" />
              <span>{deviceLine}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          Dual-Camera iPhone &amp; iPad FAQs
        </h2>
        <div className="space-y-3">
          {DUAL_CAMERA_FAQS.map((faq) => (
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
