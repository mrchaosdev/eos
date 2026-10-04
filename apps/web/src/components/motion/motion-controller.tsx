"use client"

import { usePathname } from "next/navigation"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap"
import { isRevealPreset, revealPresets } from "@/lib/motion/presets"
import { prefersReducedMotion } from "@/lib/motion/reduced-motion"

/**
 * One controller per layout owns every scroll reveal, instead of each component creating
 * its own ScrollTriggers. Elements opt in with `data-reveal="heading|panel|signal|fade"`.
 * Content is fully present without this (progressive enhancement).
 */
export function MotionController() {
  const pathname = usePathname()

  useGSAP(
    () => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-revealed])")
      if (elements.length === 0) return

      if (prefersReducedMotion()) {
        for (const el of elements) el.setAttribute("data-revealed", "")
        return
      }

      for (const el of elements) {
        const preset = isRevealPreset(el.dataset.reveal) ? el.dataset.reveal : "panel"
        gsap.set(el, revealPresets[preset].from)
        el.setAttribute("data-revealed", "")
      }

      ScrollTrigger.batch(elements, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          for (const [index, el] of (batch as HTMLElement[]).entries()) {
            const preset = isRevealPreset(el.dataset.reveal) ? el.dataset.reveal : "panel"
            // clearProps hands styling back to CSS once the reveal settles.
            gsap.to(el, { ...revealPresets[preset].to, delay: index * 0.08, clearProps: "all" })
          }
        },
      })
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return null
}
