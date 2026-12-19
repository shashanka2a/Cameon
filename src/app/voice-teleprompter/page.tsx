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

const PAGE_PATH = '/voice-teleprompter';
const PAGE_TITLE = 'Voice-Synced Teleprompter for iPhone | Cameon';
const PAGE_DESCRIPTION =
  'How to set up a voice-synced teleprompter on iPhone and iPad, format scripts for natural pacing, maintain direct eye contact, and optimize lighting and microphone placement.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
});

const STEPS = [
  {
    title: 'Open the teleprompter and add your script',
    detail:
      'Tap the teleprompter icon in the top-right toolbar of Cameon, tap the edit pencil icon to paste or write your talking points, and break text into short readable phrases.',
  },
  {
    title: 'Adjust text size, opacity, and scroll mode',
    detail:
      'Tap the gear icon inside the teleprompter panel to tune font size, overlay background opacity, and either voice-synced scrolling or fixed manual scroll speed.',
  },
  {
    title: 'Position the window near the camera lens',
    detail:
      'Keep the active highlighted line as close as possible to the front camera notch/island so your eyes stay aimed directly at viewers.',
  },
  {
    title: 'Press record and speak at your normal pace',
    detail:
      'Voice sync listens locally through your microphone, advancing text as you speak and pausing naturally whenever you breathe or improvise.',
  },
] as const;

const TIPS = [
  'Format lines at roughly 6–8 words per line with blank line breaks between ideas so each sentence reads in a single glance.',
  'Write how you speak—short contractions and plain words sound far more natural on camera than dense paragraphs.',
  'Read around 130–150 words per minute for tutorials and product explanations; rush only if the topic benefits from fast pacing.',
  'Keep the phone roughly 20–30 inches (50–75 cm) away so slight horizontal eye movement across lines stays practically invisible.',
] as const;

const TROUBLESHOOTING = [
  {
    issue: 'Voice-synced scrolling pauses or stops moving',
    fix: 'Check iOS Settings → Cameon → Microphone to ensure Microphone access is allowed, and confirm mute is toggled off in the camera toolbar.',
  },
  {
    issue: 'Viewers can tell your eyes are reading side to side',
    fix: 'Narrow the teleprompter window, increase distance slightly from the lens, and move the active highlight line directly beneath the front camera.',
  },
  {
    issue: 'Script is hard to read over bright backgrounds',
    fix: 'Increase the teleprompter panel opacity inside the panel settings gear so the ivory text keeps crisp contrast against the live preview.',
  },
] as const;

const FAQS: FaqItem[] = [
  {
    question: 'Does the voice-synced teleprompter upload my audio or scripts?',
    answer:
      'No. Cameon processes microphone audio locally on your iPhone or iPad to pace scrolling. Audio is not retained as voiceprints or sent to cloud servers.',
  },
  {
    question: 'Can I switch to manual scrolling instead of voice sync?',
    answer:
      'Yes. Inside the teleprompter settings panel, you can adjust text size, overlay opacity, and scrolling speed whenever you prefer a steady timer.',
  },
  {
    question: 'Does the teleprompter show up in my saved video?',
    answer:
      'No. The floating teleprompter card is strictly a live viewfinder overlay and never appears in your saved or exported recordings.',
  },
];

const breadcrumb = buildBreadcrumbNode(
  [
    { name: SITE_NAME, path: '/' },
    { name: 'Guides', path: '/#features' },
    { name: 'Voice Teleprompter', path: PAGE_PATH },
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
      headline: 'How to use a voice-synced teleprompter on iPhone',
      description: PAGE_DESCRIPTION,
      image: `${SITE_URL}/images/cameon-voice-teleprompter.webp`,
    }),
    buildFaqNode(FAQS, PAGE_PATH),
  ],
};

export default function VoiceTeleprompterGuidePage() {
  return (
    <GuideArticle
      featureKey="voice-teleprompter"
      currentPath={PAGE_PATH}
      breadcrumbLabel="Voice Teleprompter"
      title="How to use a voice-synced teleprompter on iPhone"
      readTime="4 min read"
      intro="A voice-synced teleprompter paces your script automatically as you speak, pausing when you breathe or go off-script. In Cameon, tap the teleprompter icon, paste short-line talking points, position the overlay beneath the front camera lens, and record with on-device voice tracking—no external glass rig required."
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
          How the teleprompter overlay works
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Fixed-speed timers force you to rush if you elaborate on a point.
          Cameon&apos;s overlay listens locally through your microphone and
          highlights the active spoken phrase so you can speak conversationally,
          pause naturally, and restart lines without touching the screen.
        </p>

        <GuideFigure
          src="/images/cameon-guide-teleprompter-card.webp"
          alt="Cropped view of Cameon floating teleprompter card showing active highlighted phrase, edit icon, settings gear, and expand button"
          width={444}
          height={264}
          maxWidthClass="max-w-[360px]"
          caption="The floating script panel includes an edit pencil, active phrase highlight, settings gear, and expand control."
        />
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          How to maintain natural eye contact
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Eye-line drift happens when text sits near the middle of the screen or
          too close to your face. Raising the device so the lens is at eye level
          and anchoring the highlighted line right below the camera minimizes
          the vertical gaze angle dramatically.
        </p>

        {/* Minimal inline eye-contact schematic */}
        <figure className="my-7 flex flex-col items-center">
          <svg
            viewBox="0 0 420 150"
            className="w-full max-w-[420px] rounded-[12px] border border-white/[0.08] bg-[#141413] p-2"
            role="img"
            aria-label="Diagram showing recommended 20 to 30 inch distance between speaker eyes and iPhone camera lens with script directly below lens"
          >
            {/* Speaker */}
            <circle cx="72" cy="58" r="18" fill="#d8d5ce" fillOpacity="0.16" stroke="#d8d5ce" strokeWidth="1.2" />
            <path d="M48 112c5-20 43-20 48 0" fill="none" stroke="#d8d5ce" strokeWidth="1.2" strokeLinecap="round" />
            <text x="72" y="132" fill="#a8a6a0" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
              Speaker
            </text>

            {/* Phone */}
            <rect x="330" y="34" width="32" height="62" rx="5" fill="#1d1d1b" stroke="#6b6861" strokeWidth="1.3" />
            <circle cx="346" cy="44" r="3" fill="#e63946" />
            <rect x="335" y="51" width="22" height="14" rx="2" fill="rgba(242,239,233,0.18)" stroke="#f2efe9" strokeWidth="0.8" />
            <text x="346" y="114" fill="#a8a6a0" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
              Lens + Script
            </text>

            {/* Gaze line */}
            <line x1="90" y1="54" x2="342" y2="44" stroke="#e63946" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="90" y1="58" x2="334" y2="58" stroke="#d8d5ce" strokeOpacity="0.55" strokeWidth="1" />

            {/* Distance marker */}
            <line x1="106" y1="90" x2="318" y2="90" stroke="#6b6861" strokeWidth="1" />
            <text x="212" y="84" fill="#d8d5ce" fontSize="10" fontFamily="monospace" textAnchor="middle">
              20–30 in (50–75 cm)
            </text>
          </svg>
          <figcaption className="mt-2.5 text-center text-[13px] text-[#a8a6a0]">
            Keeping your script close to the front lens narrows the vertical
            gaze gap to just a few degrees.
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-white/[0.08] py-8 min-[768px]:py-10">
        <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#f5f5f3] min-[768px]:text-[25px]">
          Lighting and microphone placement
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          Clear audio and soft light matter more than complex rigs when filming
          talking-head explanations. Face a diffused window or soft key light
          positioned slightly above eye level so shadows fall naturally, and
          avoid placing strong backlighting behind your shoulders.
        </p>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#d8d5ce] min-[768px]:text-[17px]">
          For cleaner voice detection and speech quality, record in a quiet room
          with soft surfaces (curtains, rugs, or bookshelves) to reduce echo.
          Keep the phone microphone unobstructed—or plug in an external mic—so
          both the recorded clip and voice-synced scrolling track every phrase
          accurately.
        </p>
      </section>
    </GuideArticle>
  );
}
