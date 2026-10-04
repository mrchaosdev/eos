/** Durations in seconds (GSAP units). Mirrors DESIGN_SYSTEM §12. */
export const durations = {
  instant: 0.12,
  button: 0.16,
  panel: 0.22,
  modal: 0.28,
  reveal: 0.75,
  hero: 0.95,
} as const

/** The whole easing vocabulary. Nothing else is allowed (DESIGN_SYSTEM §13). */
export const eases = {
  ui: "power2.out",
  reveal: "power3.out",
  cinematic: "power4.inOut",
  organic: "sine.inOut",
} as const
