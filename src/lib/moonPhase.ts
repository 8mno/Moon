/** Mean length of a lunation (new moon to new moon), in days. */
const SYNODIC_MONTH = 29.530588853;
/** A reference new moon: 2000-01-06 18:14 UTC. */
const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const DAY_MS = 86_400_000;

export const PHASE_NAMES = [
  'new',
  'waxingCrescent',
  'firstQuarter',
  'waxingGibbous',
  'full',
  'waningGibbous',
  'lastQuarter',
  'waningCrescent',
] as const;
export type PhaseName = (typeof PHASE_NAMES)[number];

export interface MoonPhase {
  /** Position in the lunation: 0 = new, 0.5 = full, back to 1 = new. */
  age: number;
  /** Fraction of the disc that is lit, 0 to 1. */
  illumination: number;
  waxing: boolean;
  name: PhaseName;
}

/**
 * Approximate phase from the mean synodic month. Accurate to within about half a
 * day, which is plenty for a decorative mark and a caption.
 */
export function getMoonPhase(date: Date): MoonPhase {
  const days = (date.getTime() - REFERENCE_NEW_MOON) / DAY_MS;
  const age = (((days / SYNODIC_MONTH) % 1) + 1) % 1;
  const illumination = (1 - Math.cos(2 * Math.PI * age)) / 2;
  // Eight equal slices centred on new, first quarter, full and so on.
  const index = Math.floor(age * 8 + 0.5) % 8;
  return { age, illumination, waxing: age < 0.5, name: PHASE_NAMES[index] ?? 'new' };
}

/**
 * SVG path (in a viewBox centred on 0,0 with the given radius) for the lit part of
 * the disc, drawn as seen with the lit side on the right. Mirror it for a waning moon.
 */
export function litPath(age: number, radius: number): string {
  const k = Math.cos(2 * Math.PI * age);
  // Snap tiny floating-point residue (cos at the quarters) to a clean number.
  const rx = Math.round(Math.abs(k) * radius * 1000) / 1000;
  // Terminator bulges toward the lit side for a crescent, away from it for a gibbous moon.
  const sweep = k > 0 ? 0 : 1;
  return `M 0 ${-radius} A ${radius} ${radius} 0 0 1 0 ${radius} A ${rx} ${radius} 0 0 ${sweep} 0 ${-radius} Z`;
}
