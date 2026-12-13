export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I shoot vertical and horizontal video at the same time?',
    answer:
      'Cameon works as a dual orientation camera and 9:16 and 16:9 video recorder in a single take. Hit record once to save clean vertical footage for Reels, TikTok, and Shorts alongside 16:9 widescreen video for YouTube, plus your original capture.',
  },
  {
    question: 'Can I record with the front and back camera together?',
    answer:
      'Yes. Cameon is a front and back camera app that records both lenses in sync. Choose between Picture-in-Picture (PiP), split screen video recorder mode, or diagonal framing without extra editing.',
  },
  {
    question: 'Is Cameon a no watermark dual camera app?',
    answer:
      'Yes. Every export is completely watermark-free across all Cameon plans, including during your 3-day free trial.',
  },
  {
    question: 'How does the voice teleprompter camera work?',
    answer:
      'Cameon includes a voice-tracked teleprompter that paces with your speech and overlays safe-zone guides so every line stays inside your 9:16 and 16:9 framing.',
  },
  {
    question: 'What resolution and pricing options does Cameon offer for YouTube and Reels?',
    answer:
      'Start with Free HD recording and zero watermarks, or unlock 4K 60fps, Dual Lens, and the voice-synced teleprompter with Weekly ($3.99/week with a 3-day free trial), Monthly ($7.99/month), or Yearly ($24.99/year — $2.08/month billed yearly, save 74%).',
  },
];
