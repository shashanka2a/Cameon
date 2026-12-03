export type IconName =
  | 'arrow'
  | 'check'
  | 'apple'
  | 'play'
  | 'shield'
  | 'camera'
  | 'rotate'
  | 'chevron';

const ICON_PATHS: Record<IconName, string> = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'm5 12 4 4L19 6',
  apple:
    'M15 3c0 2-1 3-3 3 0-2 1-3 3-3ZM16 7c-2-1-3 0-4 0s-3-1-5 0c-4 3-1 12 2 13 1 0 2-1 3-1s2 1 3 1c2-1 3-3 4-5-4-2-3-5-1-6l-2-2Z',
  play: 'm7 4 14 8-14 8V4Z',
  shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
  camera: 'M4 7h4l2-3h4l2 3h4v13H4V7Zm12 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  rotate: 'M4 10a8 8 0 1 1 1 8M4 4v6h6',
  chevron: 'm6 9 6 6 6-6',
};

export function Icon({
  name,
  className = '',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
