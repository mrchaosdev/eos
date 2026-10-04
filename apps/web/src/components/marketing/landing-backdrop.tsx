"use client"

import { useEffect, useRef } from "react"

import { EyeIsland } from "@/components/webgl/eye/eye-island"
import { eyeStage } from "@/lib/eye/eye-stage"
import { prefersReducedMotion } from "@/lib/motion/reduced-motion"

/** How dark the Eye gets behind the content sections (0 = full Eye, 1 = void). */
const CONTENT_DIM = 0.74
/** The finale returns to the Eye (blueprint §14, section 08). */
const FINALE_DIM = 0.18

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * The Evil Eye as the fixed background of the whole landing page. Scrolling out of the hero
 * glides the Eye to the centre and dims it so content stays readable; the final section
 * brings it back. Sections opt in with `data-landing="hero"` and `data-landing="finale"`.
 */
export function LandingBackdrop() {
  const dimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dim = dimRef.current
    const hero = document.querySelector<HTMLElement>("[data-landing='hero']")
    const finale = document.querySelector<HTMLElement>("[data-landing='finale']")
    if (!dim || !hero) return
    // Gliding the Eye is motion; dimming is not. Reduced motion keeps the Eye in place.
    const glide = !prefersReducedMotion()

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const heroProgress = ease(clamp01(window.scrollY / (hero.offsetHeight * 0.85)))
      const finaleProgress = finale
        ? ease(clamp01((vh - finale.getBoundingClientRect().top) / (vh * 0.75)))
        : 0
      const opacity = lerp(lerp(0, CONTENT_DIM, heroProgress), FINALE_DIM, finaleProgress)
      dim.style.opacity = opacity.toFixed(3)
      eyeStage.setFocus(glide ? heroProgress : 0)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      eyeStage.setFocus(0)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <EyeIsland />
      <div ref={dimRef} className="absolute inset-0 bg-void" style={{ opacity: 0 }} />
    </div>
  )
}
