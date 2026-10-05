export type QualityTier = "high" | "medium" | "low" | "static"

export type QualityEnvironment = {
  reducedMotion: boolean
  webgl: boolean
  coarsePointer: boolean
  viewportWidth: number
  devicePixelRatio: number
  hardwareConcurrency: number | undefined
  deviceMemory: number | undefined
}

// The Evil Eye costs three texture taps per pixel, so tiers mostly trade resolution and
// frame rate. Fire is soft: rendering under 1x on phones costs nothing visually.
export const tierSettings: Record<
  Exclude<QualityTier, "static">,
  { maxDpr: number; fps: number }
> = {
  // 1.5 instead of 2: ~44% fewer fragments on retina, invisible on soft fire, and it keeps
  // the fixed full-screen backdrop at 60fps while the page scrolls over it.
  high: { maxDpr: 1.5, fps: 60 },
  medium: { maxDpr: 1.25, fps: 60 },
  low: { maxDpr: 0.85, fps: 30 },
}

/** Pure tier decision so it can be unit tested without a browser (blueprint §55). */
export function detectQualityTier(env: QualityEnvironment): QualityTier {
  if (env.reducedMotion || !env.webgl) return "static"
  if (env.coarsePointer || env.viewportWidth < 768) return "low"
  const weakCpu = env.hardwareConcurrency !== undefined && env.hardwareConcurrency <= 4
  const weakMemory = env.deviceMemory !== undefined && env.deviceMemory <= 4
  if (weakCpu || weakMemory) return "medium"
  return env.devicePixelRatio >= 1.5 ? "high" : "medium"
}

export function downgradeTier(tier: QualityTier): QualityTier {
  if (tier === "high") return "medium"
  if (tier === "medium") return "low"
  return "static"
}

export function readQualityEnvironment(): QualityEnvironment {
  const nav = navigator as Navigator & { deviceMemory?: number }
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    webgl: hasWebGL(),
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    viewportWidth: window.innerWidth,
    devicePixelRatio: window.devicePixelRatio || 1,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
  }
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl"))
  } catch {
    return false
  }
}
