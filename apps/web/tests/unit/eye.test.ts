import { describe, expect, it } from "vitest"

import {
  damp,
  EVIL_EYE_DEFAULTS,
  eyeLayout,
  introProgress,
  targetsForMode,
} from "@/components/webgl/eye/eye-controller"
import {
  detectQualityTier,
  downgradeTier,
  type QualityEnvironment,
} from "@/components/webgl/eye/eye-quality"

const desktop: QualityEnvironment = {
  reducedMotion: false,
  webgl: true,
  coarsePointer: false,
  viewportWidth: 1440,
  devicePixelRatio: 2,
  hardwareConcurrency: 12,
  deviceMemory: 16,
}

describe("eye quality tiers", () => {
  it("never renders WebGL with reduced motion or without WebGL", () => {
    expect(detectQualityTier({ ...desktop, reducedMotion: true })).toBe("static")
    expect(detectQualityTier({ ...desktop, webgl: false })).toBe("static")
  })

  it("uses the low tier on touch / small screens", () => {
    expect(detectQualityTier({ ...desktop, coarsePointer: true })).toBe("low")
    expect(detectQualityTier({ ...desktop, viewportWidth: 390 })).toBe("low")
  })

  it("picks high on capable HiDPI desktops and medium on weaker ones", () => {
    expect(detectQualityTier(desktop)).toBe("high")
    expect(detectQualityTier({ ...desktop, devicePixelRatio: 1 })).toBe("medium")
    expect(detectQualityTier({ ...desktop, hardwareConcurrency: 4 })).toBe("medium")
  })

  it("downgrades step by step to static", () => {
    expect(downgradeTier("high")).toBe("medium")
    expect(downgradeTier("medium")).toBe("low")
    expect(downgradeTier("low")).toBe("static")
  })
})

describe("eye controller", () => {
  it("dormant matches the React Bits Evil Eye defaults", () => {
    expect(targetsForMode("dormant", 0, 0)).toMatchObject({
      intensity: EVIL_EYE_DEFAULTS.intensity,
      pupilSize: EVIL_EYE_DEFAULTS.pupilSize,
      glow: EVIL_EYE_DEFAULTS.glowIntensity,
      flameSpeed: EVIL_EYE_DEFAULTS.flameSpeed,
    })
  })

  it("contracts the pupil and speeds the flames while scanning, dilates on result", () => {
    const dormant = targetsForMode("dormant", 0, 0)
    expect(targetsForMode("scanning", 0, 0).pupilSize).toBeLessThan(dormant.pupilSize)
    expect(targetsForMode("scanning", 0, 0).flameSpeed).toBeGreaterThan(dormant.flameSpeed)
    expect(targetsForMode("result", 0, 0).pupilSize).toBeGreaterThan(dormant.pupilSize)
  })

  it("decays the confirmation flare and the error tint", () => {
    expect(targetsForMode("confirmed", 0, 0).flare).toBe(1)
    expect(targetsForMode("confirmed", 3000, 0).flare).toBeLessThan(0.01)
    expect(targetsForMode("error", 0, 0).error).toBe(1)
    expect(targetsForMode("error", 8000, 0).error).toBeLessThan(0.01)
  })

  it("damps toward the target without overshoot", () => {
    const next = damp(0, 1, 3, 0.016)
    expect(next).toBeGreaterThan(0)
    expect(next).toBeLessThan(1)
    expect(damp(0, 1, 3, 10)).toBeCloseTo(1)
  })

  it("starts dark and ends fully ignited", () => {
    expect(introProgress(0)).toEqual({ ignite: 0 })
    expect(introProgress(5)).toEqual({ ignite: 1 })
  })

  it("places the eye center-right on landscape and upper-middle on portrait", () => {
    const desktop = eyeLayout(1440, 900)
    expect(desktop.center).toEqual([0.66, 0.5])
    expect(desktop.scale).toBe(0.8)
    expect(eyeLayout(390, 844).center).toEqual([0.5, 0.3])
  })

  it("converts the centre into the shader offset (y up, half-height units)", () => {
    const { offset } = eyeLayout(1600, 800)
    expect(offset[0]).toBeCloseTo(0.32 * 2)
    expect(offset[1]).toBeCloseTo(0)
    expect(eyeLayout(390, 844).offset[1]).toBeCloseTo(0.4)
  })

  it("matches the poster CSS size on portrait (min(62.5cqh, 131.25cqw) × 0.8 / height)", () => {
    const { scale } = eyeLayout(390, 844)
    expect(scale).toBeCloseTo((Math.min(0.625 * 844, 1.3125 * 390) * 0.8) / 844)
  })

  it("glides from the hero layout to the centre as focus goes 0 → 1", () => {
    expect(eyeLayout(1440, 900, 0).center).toEqual([0.66, 0.5])
    expect(eyeLayout(1440, 900, 1).center[0]).toBeCloseTo(0.5)
    const mid = eyeLayout(1440, 900, 0.5).center[0]
    expect(mid).toBeLessThan(0.66)
    expect(mid).toBeGreaterThan(0.5)
    expect(eyeLayout(390, 844, 1).center[1]).toBeCloseTo(0.42)
  })
})
