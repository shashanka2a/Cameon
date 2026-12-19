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

const PAGE_PATH = '/record-vertical-and-horizontal-video';
const PAGE_TITLE = 'Record Vertical and Horizontal Video at Once | Cameon';
const PAGE_DESCRIPTION =
  'Learn how to record 9:16 vertical and 16:9 horizontal video simultaneously on iPhone and iPad, compare platform aspect ratios, frame subjects for both crops, and export cleanly.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
});

const PLATFORM_RATIOS = [
  { platform: 'YouTube (long-form)', ratio: '16:9', typicalRes: '1920×1080 or 3840×2160' },
  { platform: 'YouTube Shorts', ratio: '9:16', typicalRes: '1080×1920' },
  { platform: 'Instagram Reels', ratio: '9:16', typicalRes: '1080×1920' },
  { platform: 'TikTok', ratio: '9:16', typicalRes: '1080×1920' },
  { platform: 'Web embeds & courses', ratio: '16:9', typicalRes: '1920×1080' },
] as const;

const STEPS = [
  {
    title: 'Select Dual Lens mode',
    detail:
      'Open Cameon and choose Dual Lens in the bottom mode switcher. Floating 9:16 vertical and 16:9 horizontal preview thumbnails appear on the right side of the viewfinder.',
  },
  {
    title: 'Frame the subject inside both previews',
    detail:
      'Use the rule-of-thirds grid and compare both floating thumbnails before hitting record. Tap the swap icon between thumbnails whenever you want to prioritize the other aspect ratio preview.',
  },
  {
    title: 'Choose your resolution and start recording',
    detail:
      'Check the resolution pill in the top-left corner (HD starter or up to 4K 60 FPS on supported devices and modes), then press the shutter once to capture both formats together.',
  },
  {
    title: 'Review and export from Saved Recordings',
    detail:
      'Open Saved Recordings, filter by Dual if helpful, verify framing in each clip, and save watermark-free files directly to your Photos library.',
  },
] as const;

const TIPS = [
  'Step slightly farther back than usual so the vertical 9:16 crop retains shoulder room, hand gestures, and background context.',
  'Keep the primary speaker or product centered horizontally while filming; side-by-side props can fall outside the 9:16 boundary.',
  'Leave margin at the top and bottom of the 9:16 preview for Reels, Shorts, and TikTok interface buttons and captions.',
  'Test a short 5-second clip first in your target lighting so exposure stays consistent across both formats.',
] as const;

const TROUBLESHOOTING = [
  {
    issue: 'Hands or props get cut off in the 9:16 version',
    fix: 'Use the 1× lens from a slightly wider distance and align key action inside the center column of the grid overlay instead of the outer edges.',
  },
  {
    issue: '4K 60 FPS is unavailable or files grow quickly',
    fix: 'Maximum resolution and frame rate vary by device hardware and active recording mode. Dropping to 30 FPS or 1080p reduces heat and storage usage on longer sessions.',
  },
  {
    issue: 'Exports do not appear in Photos',
    fix: 'Open iPhone Settings → Cameon → Photos and confirm permission is enabled so Cameon can write exported clips to your library.',
  },
] as const;

const FAQS: FaqItem[] = [
  {
    question: 'Do I have to rotate my phone to record 9:16 and 16:9 at the same time?',
    answer:
      'No. Dual Lens mode monitors and captures both vertical 9:16 and horizontal 16:9 framings simultaneously while you hold your iPhone or iPad steadily in one position.',
  },
  {
    question: 'Why is recording both formats better than cropping 16:9 in an editor?',
    answer:
      'Cropping horizontal footage to vertical later discards roughly two-thirds of the horizontal frame and risks cutting off movement you could not see while filming. Previewing both ratios live lets you compose deliberately on set.',
  },
  {
    question: 'Does Cameon add a watermark to exported videos?',
    answer:
      'No. Cameon processes recordings locally on device and saves exported videos without adding a watermark.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Guides', path: '/#features' },
    { name: 'Dual Format Recording', path: PAGE_PATH },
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
      headline: 'How to record vertical and horizontal video at the same time',
      description: PAGE_DESCRIPTION,
      image: `${SITE_URL}/images/cameon-dual-format-recording.webp`,
    }),
    buildFaqNode(FAQS, PAGE_PATH),
  ],
};

export default function DualFormatGuidePage() {
  return (
    <GuideArticle
      featureKey="record-vertical-and-horizontal-video"
      currentPath={PAGE_PATH}
      breadcrumbLabel="Dual Format Recording"
      title="How to record vertical and horizontal video at the same time"
      readTime="4 min read"
      intro="To record vertical (9:16) and horizontal (16:9) video in a single take on iPhone or iPad, switch Cameon to Dual Lens mode, align your subject within the shared center zone using both live preview thumbnails, and press record once. You save both formats from the same performance without filming twice."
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
          What is the difference between 9:16 and 16:9?
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Aspect ratio describes the proportion of a video&apos;s width to its
          height. Widescreen 16:9 fills desktop monitors, TVs, and horizontal
          YouTube players, while portrait 9:16 fills handheld phone screens
          used by Reels, Shorts, and TikTok. Shooting both simultaneously avoids
          awkward black bars or rushed timeline reframing.
        </p>

        {/* Minimal inline framing schematic */}
        <figure className="my-7 flex flex-col items-center">
          <svg
            viewBox="0 0 420 190"
            className="w-full max-w-[420px] rounded-[12px] border border-white/[0.08] bg-[#141413] p-2"
            role="img"
            aria-label="Diagram showing a vertical 9:16 safe zone centered inside a horizontal 16:9 frame"
          >
            <rect
              x="24"
              y="26"
              width="372"
              height="138"
              rx="6"
              fill="#1d1d1b"
              stroke="#6b6861"
              strokeWidth="1.2"
            />
            <rect
              x="166"
              y="14"
              width="88"
              height="162"
              rx="6"
              fill="rgba(230,57,70,0.08)"
              stroke="#e63946"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="210" cy="76" r="16" fill="#d8d5ce" fillOpacity="0.22" stroke="#d8d5ce" strokeWidth="1.2" />
            <path d="M188 122c4-18 40-18 44 0" fill="none" stroke="#d8d5ce" strokeWidth="1.2" strokeLinecap="round" />
            <text x="40" y="48" fill="#a8a6a0" fontSize="11" fontFamily="monospace">
              16:9
            </text>
            <text x="210" y="168" fill="#ff9ca3" fontSize="10" fontFamily="monospace" textAnchor="middle">
              9:16 safe zone
            </text>
          </svg>
          <figcaption className="mt-2.5 text-center text-[13px] text-[#a8a6a0]">
            Keep primary subjects inside the center band so both 16:9 and 9:16
            deliver clean headroom and framing.
          </figcaption>
        </figure>

        {/* Responsive aspect-ratio comparison table */}
        <div className="mt-6 overflow-x-auto rounded-[12px] border border-white/[0.08]">
          <table className="w-full min-w-[420px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.03] text-[#f5f5f3]">
                <th className="px-4 py-3 font-semibold">Platform</th>
                <th className="px-4 py-3 font-semibold">Aspect ratio</th>
                <th className="px-4 py-3 font-semibold">Common resolution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-[#d8d5ce]">
              {PLATFORM_RATIOS.map((row) => (
                <tr key={row.platform}>
                  <td className="px-4 py-2.5">{row.platform}</td>
                  <td className="px-4 py-2.5 font-mono text-[13px] text-[#f5f5f3]">
                    {row.ratio}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[13px] text-[#a8a6a0]">
                    {row.typicalRes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          How to frame subjects for both formats
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Treat the 9:16 thumbnail as your inner boundary and the 16:9 thumbnail
          as your establishing environment. Position eyes along the upper
          rule-of-thirds line, avoid standing flush against one side of the
          frame, and use the live thumbnails to verify that movement stays
          visible before committing to a long take.
        </p>

        <GuideFigure
          src="/images/cameon-guide-dual-thumbnails.webp"
          alt="Cropped view of Cameon Dual Lens floating 9:16 and 16:9 live framing thumbnails and swap button"
          width={350}
          height={485}
          maxWidthClass="max-w-[230px]"
          caption="Cropped Dual Lens controls showing live 9:16 and 16:9 previews with the swap toggle."
        />
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          Saving and exporting recordings
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Every clip you record is stored locally inside Saved Recordings with
          format labels (Dual, Single, or Front/Back), duration, resolution, and
          frame rate metadata. Because processing happens on device and requires
          no account sign-in, you can review takes offline and export clean
          files directly to Photos without watermarks.
        </p>

        <GuideFigure
          src="/images/cameon-recording-library.webp"
          alt="Cameon Saved Recordings library organizing Dual, Single, and Front/Back clips with resolution labels"
          width={720}
          height={1033}
          maxWidthClass="max-w-[230px]"
          caption="Saved Recordings groups captures by mode with duration, resolution, and frame rate details."
        />
      </section>
    </GuideArticle>
  );
}
