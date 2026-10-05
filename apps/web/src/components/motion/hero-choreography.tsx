"use client"

import { useRef, type ReactNode } from "react"

import { gsap, useGSAP } from "@/lib/motion/gsap"
import { durations, eases } from "@/lib/motion/timings"
import { prefersReducedMotion } from "@/lib/motion/reduced-motion"

/**
 * Hero intro (blueprint §43). Copy starts ~0.9s in, while the shader is still igniting, so
 * the page never feels like it is waiting on the Eye. Interaction is never blocked —
 * elements are clickable while they animate.
 */
export function HeroChoreography({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope)
      const all = q("[data-hero]")
      if (prefersReducedMotion()) {
        for (const el of all) el.setAttribute("data-revealed", "")
        return
      }

      // Repeat visits in the same session skip the long wait.
      const seen = safeSessionFlag("eos.hero.seen")
      const offset = seen ? 0.15 : 0.9

      const tl = gsap.timeline({ delay: offset })
      for (const el of all) el.setAttribute("data-revealed", "")

      tl.fromTo(
        q("[data-hero='line']"),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: durations.hero, ease: eases.reveal, stagger: 0.25 },
      )
        .fromTo(
          q("[data-hero='meta']"),
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: eases.ui },
          "<0.1",
        )
        .fromTo(
          q("[data-hero='copy']"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: eases.reveal },
          "-=0.45",
        )
        .fromTo(
          q("[data-hero='cta']"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: eases.reveal },
          "-=0.45",
        )
        .fromTo(
          q("[data-hero='hint']"),
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: eases.ui },
          "-=0.2",
        )
    },
    { scope },
  )

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  )
}

function safeSessionFlag(key: string): boolean {
  try {
    const seen = window.sessionStorage.getItem(key) === "1"
    window.sessionStorage.setItem(key, "1")
    return seen
  } catch {
    return false
  }
}
