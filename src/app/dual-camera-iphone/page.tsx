import type { Metadata } from 'next';
import { GuideArticle, GuideFigure } from '@/components/GuideArticle';
import {
  buildArticleNode,
  buildBreadcrumbNode,
  buildFaqNode,
  buildPageMetadata,
  buildWebPageNode,
  SITE_NAME,
  SITE_URL,
  type FaqItem,
} from '@/lib/seo-data';

const PAGE_PATH = '/dual-camera-iphone';
const PAGE_TITLE = 'Record Front and Back Cameras on iPhone | Cameon';
const PAGE_DESCRIPTION =
  'Learn how to record front and back cameras simultaneously on iPhone and iPad, compare PiP, split-screen, and diagonal layouts, switch feeds live, and check MultiCam compatibility.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
});

const LAYOUT_COMPARISON = [
  {
    layout: 'Picture-in-Picture (PiP)',
    bestFor: 'Travel vlogs & walkthroughs',
    strength: 'Keeps the scene full frame while showing your reaction in a movable corner inset.',
  },
  {
    layout: 'Split Screen',
    bestFor: 'Reactions & interviews',
    strength: 'Gives both speaker and subject equal visual weight with zero overlapping.',
  },
  {
    layout: 'Diagonal',
    bestFor: 'Dynamic outdoor & action clips',
    strength: 'Creates energetic editorial separation between front and rear views.',
  },
] as const;

const STEPS = [
  {
    title: 'Switch to Front/Back mode',
    detail:
      'Open Cameon and select Front/Back in the bottom mode bar. On compatible Apple MultiCam devices, both cameras activate together immediately.',
  },
  {
    title: 'Pick your layout',
    detail:
      'Use the vertical layout control on the right side of the viewfinder to switch between Picture-in-Picture, split-screen, or diagonal framing.',
  },
  {
    title: 'Position the inset or swap primary feeds',
    detail:
      'In PiP mode, place the inset where it will not cover faces or key action. Tap the circular swap button beside the window to flip which camera occupies the main frame.',
  },
  {
    title: 'Record and review locally',
    detail:
      'Tap record to capture both camera feeds in sync. Clips appear under the Front/Back tab in Saved Recordings for watermark-free export.',
  },
] as const;

const TIPS = [
  'Hold the phone steady at chest-to-eye height while vlogging so your rear lens stays level and your front camera shows a natural angle.',
  'Face ambient light when filming reaction clips indoors; rear cameras generally handle low light better than the front TrueDepth sensor.',
  'Keep the PiP inset off the bottom-right corner if you plan to add subtitles or platform UI buttons on TikTok or Reels.',
  'Tap swap briefly when introducing a location (front main), then flip to the scenery (rear main) without pausing the take.',
] as const;

const TROUBLESHOOTING = [
  {
    issue: 'Simultaneous front and back recording is unavailable',
    fix: 'Apple hardware MultiCam support is required: iPhone XS, XS Max, XR, iPhone 11 through 16 series and newer, or supported iPad Pro models (A12X / M-series) running iOS/iPadOS 13 or later.',
  },
  {
    issue: 'Device warms up during long dual-camera sessions',
    fix: 'Running two image sensors and real-time encoding consumes extra power. Lower screen brightness, avoid direct sunlight, and keep long takes shorter when shooting at high frame rates.',
  },
  {
    issue: 'One camera feed looks darker than the other',
    fix: 'Front and rear lenses meter independently. Turn slightly toward a single window or consistent light source so both cameras share balanced exposure.',
  },
] as const;

const FAQS: FaqItem[] = [
  {
    question: 'Can I switch the front and back camera feeds while recording?',
    answer:
      'Yes. Tap the swap button beside the preview window in Front/Back mode to flip which camera appears as the main background feed and which sits inside the inset or secondary panel.',
  },
  {
    question: 'Which iPhones support front and back recording at the same time?',
    answer:
      'Simultaneous multi-camera recording works on iPhone XS, XS Max, XR, iPhone 11, 12, 13, 14, 15, and 16 series and newer, plus supported iPad Pro models with A12X or M-series chips running iOS/iPadOS 13 or later.',
  },
  {
    question: 'Is there a watermark on dual-camera exports?',
    answer:
      'No. Cameon processes dual-camera recordings on device and exports clean videos without watermarks.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Guides', path: '/#features' },
    { name: 'Front & Back Camera', path: PAGE_PATH },
  ],
  PAGE_PATH,
);

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      breadcrumbId: breadcrumb['@id'],
    }),
    breadcrumb,
    buildArticleNode({
      path: PAGE_PATH,
      headline: 'How to record front and back cameras simultaneously on iPhone',
      description: PAGE_DESCRIPTION,
      image: `${SITE_URL}/images/cameon-front-back-camera.webp`,
    }),
    buildFaqNode(FAQS, PAGE_PATH),
  ],
};

export default function DualCameraGuidePage() {
  return (
    <GuideArticle
      featureKey="dual-camera-iphone"
      currentPath={PAGE_PATH}
      breadcrumbLabel="Front & Back Camera"
      title="How to record front and back cameras simultaneously on iPhone"
      readTime="4 min read"
      intro="On iPhone XS or newer (and supported iPad Pro models), you can record both the front and rear cameras together using Apple MultiCam. Select Front/Back mode in Cameon, choose Picture-in-Picture, Split Screen, or Diagonal framing, and tap the swap toggle anytime to flip which camera fills the main view."
      steps={STEPS}
      tips={TIPS}
      troubleshooting={TROUBLESHOOTING}
      faqs={FAQS}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          Comparing PiP, split-screen, and diagonal layouts
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Choosing the right layout before hitting record keeps editing minimal
          and prevents your face or the scene from feeling obscured.
        </p>

        {/* Minimal inline 3-layout schematic */}
        <figure className="my-7 flex flex-col items-center">
          <svg
            viewBox="0 0 420 132"
            className="w-full max-w-[420px] rounded-[12px] border border-white/[0.08] bg-[#141413] p-2"
            role="img"
            aria-label="Schematics comparing Picture-in-Picture, Split Screen, and Diagonal dual-camera layouts"
          >
            {/* PiP */}
            <rect x="20" y="14" width="106" height="82" rx="6" fill="#1d1d1b" stroke="#6b6861" strokeWidth="1.2" />
            <rect x="82" y="54" width="36" height="34" rx="4" fill="rgba(230,57,70,0.16)" stroke="#e63946" strokeWidth="1.3" />
            <text x="73" y="114" fill="#d8d5ce" fontSize="11" fontFamily="sans-serif" textAnchor="middle">
              PiP
            </text>

            {/* Split */}
            <rect x="157" y="14" width="106" height="82" rx="6" fill="#1d1d1b" stroke="#6b6861" strokeWidth="1.2" />
            <rect x="210" y="14" width="53" height="82" rx="0" fill="rgba(230,57,70,0.1)" />
            <line x1="210" y1="14" x2="210" y2="96" stroke="#e63946" strokeWidth="1.4" />
            <text x="210" y="114" fill="#d8d5ce" fontSize="11" fontFamily="sans-serif" textAnchor="middle">
              Split Screen
            </text>

            {/* Diagonal */}
            <rect x="294" y="14" width="106" height="82" rx="6" fill="#1d1d1b" stroke="#6b6861" strokeWidth="1.2" />
            <polygon points="354,14 400,14 400,96 334,96" fill="rgba(230,57,70,0.12)" />
            <line x1="354" y1="14" x2="334" y2="96" stroke="#e63946" strokeWidth="1.4" />
            <text x="347" y="114" fill="#d8d5ce" fontSize="11" fontFamily="sans-serif" textAnchor="middle">
              Diagonal
            </text>
          </svg>
          <figcaption className="mt-2.5 text-center text-[13px] text-[#a8a6a0]">
            Front and back camera layouts available inside Front/Back mode.
          </figcaption>
        </figure>

        <div className="overflow-x-auto rounded-[12px] border border-white/[0.08]">
          <table className="w-full min-w-[440px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.03] text-[#f5f5f3]">
                <th className="px-4 py-3 font-semibold">Layout</th>
                <th className="px-4 py-3 font-semibold">Best for</th>
                <th className="px-4 py-3 font-semibold">Key strength</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-[#d8d5ce]">
              {LAYOUT_COMPARISON.map((row) => (
                <tr key={row.layout}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-medium text-[#f5f5f3]">
                    {row.layout}
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-[#c8c5be]">
                    {row.bestFor}
                  </td>
                  <td className="px-4 py-2.5">{row.strength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          Switching feeds and repositioning the inset
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          In Picture-in-Picture mode, the vertical selector lets you change
          frame shapes (split, rounded rectangle, or circle), drag the inset out
          of the way of subjects, and tap the circular swap icon next to the
          inset to flip primary and secondary cameras instantaneously.
        </p>

        <GuideFigure
          src="/images/cameon-guide-pip-controls.webp"
          alt="Cropped Cameon Front/Back camera controls showing the layout selector bar, PiP inset window, and swap icon"
          width={222}
          height={405}
          maxWidthClass="max-w-[190px]"
          caption="Layout selector, rounded Picture-in-Picture inset, and live swap control."
        />
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          Recording side-by-side on iPad
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          On supported iPad Pro models with Apple MultiCam hardware, split-screen
          recording offers a wider canvas that works well for desk tutorials,
          product reviews, and live commentary where both speaker and demo need
          generous room.
        </p>

        <GuideFigure
          src="/images/cameon-dual-camera-split-ipad.webp"
          alt="Cameon running on iPad in 50/50 split screen showing front and back cameras together"
          width={720}
          height={815}
          maxWidthClass="max-w-[260px]"
          caption="Side-by-side split-screen capture on a compatible iPad Pro."
        />
      </section>
    </GuideArticle>
  );
}
