import { useId } from 'react';
import { litPath, type MoonPhase } from '../lib/moonPhase.ts';

interface MoonMarkProps {
  phase: MoonPhase;
  /** Accessible description. Pass an empty string to mark the mark as decorative. */
  label: string;
}

/**
 * The moon as it is tonight: a dark disc with the lit part drawn from the real
 * lunar phase. Waning phases are mirrored.
 */
export function MoonMark({ phase, label }: MoonMarkProps) {
  const id = useId();
  const clipId = `${id}-clip`;
  const litId = `${id}-lit`;
  const decorative = label === '';
  return (
    <svg
      className="moon-mark"
      viewBox="-52 -52 104 104"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <clipPath id={clipId}>
          <circle r="50" />
        </clipPath>
        <radialGradient id={litId} cx="0.38" cy="0.34" r="0.85">
          <stop offset="0" stopColor="var(--moon-lit)" />
          <stop offset="1" stopColor="var(--moon-lit-edge)" />
        </radialGradient>
      </defs>
      <circle r="50" className="moon-mark__dark" />
      <g clipPath={`url(#${clipId})`} transform={phase.waxing ? undefined : 'scale(-1 1)'}>
        <path d={litPath(phase.age, 50)} className="moon-mark__lit" fill={`url(#${litId})`} />
      </g>
      <circle r="49.5" className="moon-mark__rim" fill="none" />
    </svg>
  );
}
