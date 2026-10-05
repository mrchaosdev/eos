import { durations, eases } from "./timings"

/** Reveal presets (DESIGN_SYSTEM §14). Keys match the `data-reveal` attribute values. */
export const revealPresets = {
  heading: {
    from: { yPercent: 40, opacity: 0 },
    to: { yPercent: 0, opacity: 1, duration: durations.reveal, ease: eases.reveal },
  },
  panel: {
    // Translate + fade only: scaling re-rasterises text mid-flight and reads as a wobble.
    from: { y: 20, opacity: 0 },
    to: { y: 0, opacity: 1, duration: durations.reveal, ease: eases.reveal },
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
