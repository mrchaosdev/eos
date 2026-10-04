export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches
}

/** Inline <head> script: sets the motion class before first paint (see globals.css). */
export const motionClassScript = `try{document.documentElement.classList.add(matchMedia('${REDUCED_MOTION_QUERY}').matches?'motion-reduce':'motion-ok')}catch(e){}`
