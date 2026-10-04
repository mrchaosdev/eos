import type { EyeMode } from "@/lib/eye/eye-state"

/** React Bits Evil Eye defaults, tuned to the EoS palette. */
export const EVIL_EYE_DEFAULTS = {
  eyeColor: "#FF6F37",
  backgroundColor: "#050505",
  bloodColor: "#8E160F",
  intensity: 1.5,
  pupilSize: 0.6,
  irisWidth: 0.25,
  glowIntensity: 0.35,
  noiseScale: 1.0,
  pupilFollow: 1.0,
  flameSpeed: 1.0,
} as const

export type EyeUniformState = {
  intensity: number
  /** Higher = larger dark pupil. Contracts on focus/scan, dilates on result. */
  pupilSize: number
  glow: number
  flameSpeed: number
  flare: number
  error: number
}

/** Mode → target uniforms (blueprint §25). Transient effects decay from `msInMode`. */
export function targetsForMode(mode: EyeMode, msInMode: number, time: number): EyeUniformState {
  const decay = (ms: number) => Math.exp(-msInMode / ms)
  const base = EVIL_EYE_DEFAULTS
  switch (mode) {
    case "focus":
      return { intensity: 1.68, pupilSize: 0.5, glow: 0.4, flameSpeed: 1.2, flare: 0, error: 0 }
    case "scanning":
      return { intensity: 1.6, pupilSize: 0.42, glow: 0.42, flameSpeed: 2.2, flare: 0, error: 0 }
    case "result":
      return { intensity: 1.75, pupilSize: 0.7, glow: 0.45, flameSpeed: 1.0, flare: 0, error: 0 }
    case "pending":
      return {
        intensity: 1.35 + 0.3 * Math.sin(time * 2.6),
        pupilSize: 0.55,
        glow: 0.38,
        flameSpeed: 1.4,
        flare: 0,
        error: 0,
      }
    case "confirmed":
      return {
        intensity: 1.8,
        pupilSize: 0.72,
        glow: 0.5,
        flameSpeed: 1.2,
        flare: decay(650),
        error: 0,
      }
    case "error":
      return {
        intensity: 1.15,
        pupilSize: 0.62,
        glow: 0.3,
        flameSpeed: 0.6,
        flare: 0,
        error: decay(1200),
      }
    case "dormant":
    default:
      return {
        intensity: base.intensity,
        pupilSize: base.pupilSize,
        glow: base.glowIntensity,
        flameSpeed: base.flameSpeed,
        flare: 0,
        error: 0,
      }
  }
}

/** Frame-rate independent exponential smoothing — the Eye is massive, so it has inertia. */
export function damp(current: number, target: number, rate: number, dtSeconds: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dtSeconds))
}

/** Intro choreography (blueprint §43): the eye ignites from darkness between 0.2s and 1.6s. */
export function introProgress(elapsedSeconds: number) {
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
  const easeInOut = (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2)
  return { ignite: easeInOut(clamp01((elapsedSeconds - 0.2) / 1.4)) }
}

/**
 * Where the eye sits. `focus` 0 is the hero layout — center-right on landscape, upper-middle
 * on portrait (DESIGN §7, §24); `focus` 1 centres it behind the scrolled content.
 * `center` is normalised from the top-left; `scale` is the Evil Eye scale (1 unit = half the
 * viewport height × scale). `.eos-eye-poster` in globals.css mirrors the focus-0 layout.
 */
export function eyeLayout(width: number, height: number, focus = 0) {
  const portrait = width / height < 0.9
  const hero = portrait ? [0.5, 0.3] : [0.66, 0.5]
  const centred = portrait ? [0.5, 0.42] : [0.5, 0.5]
  const t = focus * focus * (3 - 2 * focus) // smoothstep
  const center = [
    hero[0]! + (centred[0]! - hero[0]!) * t,
    hero[1]! + (centred[1]! - hero[1]!) * t,
  ] as const
  const scale = portrait ? Math.min(0.5, (width / height) * 1.05) : 0.8
  return {
    portrait,
    center,
    scale,
    /** Shader offset in the Evil Eye's uv space (y up, units of half the height). */
    offset: [((center[0] * 2 - 1) * width) / height, 1 - center[1] * 2] as const,
  }
}
