import { durations, eases } from "./timings"

/** Reveal presets (DESIGN_SYSTEM §14). Keys match the `data-reveal` attribute values. */
export const revealPresets = {
  heading: {
    from: { yPercent: 40, opacity: 0 },
    to: { yPercent: 0, opacity: 1, duration: durations.reveal, ease: eases.reveal },
  },
  panel: {
    from: { y: 18, opacity: 0, scale: 0.985 },
    to: { y: 0, opacity: 1, scale: 1, duration: durations.reveal, ease: eases.reveal },
  },
  signal: {
    from: { opacity: 0, filter: "blur(8px)" },
    to: { opacity: 1, filter: "blur(0px)", duration: durations.reveal, ease: eases.ui },
  },
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1, duration: durations.reveal, ease: eases.ui },
  },
} as const

export type RevealPreset = keyof typeof revealPresets

export function isRevealPreset(value: string | undefined): value is RevealPreset {
  return value !== undefined && value in revealPresets
}
