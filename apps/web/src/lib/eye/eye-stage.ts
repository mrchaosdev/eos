/**
 * Scroll-driven placement of the landing-page Eye. `focus` 0 = hero layout (center-right),
 * 1 = centred behind the content. Written by the landing backdrop on scroll, read by the
 * WebGL canvas every frame — no React re-renders involved.
 */
let focus = 0

export const eyeStage = {
  getFocus: (): number => focus,
  setFocus(next: number) {
    focus = Math.min(1, Math.max(0, next))
  },
}
