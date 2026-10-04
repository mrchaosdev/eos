"use client"

import { useRef, type ReactNode } from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap"
import { prefersReducedMotion } from "@/lib/motion/reduced-motion"

/**
 * Section 02 behaviour: as the section crosses the viewport a thin ember scan line sweeps
 * it and the statement in the Eye's field of vision lights up while the others dim.
 * Without motion, every statement stays fully lit.
 */
export function GazeScanner({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = scope.current
      if (!root || prefersReducedMotion()) return
      const statements = gsap.utils.toArray<HTMLElement>("[data-gaze-item]", root)
      const line = root.querySelector<HTMLElement>("[data-gaze-line]")
      if (!line || statements.length === 0) return
      root.setAttribute("data-gaze-active", "")

      ScrollTrigger.create({
        trigger: root,
        start: "top 70%",
        end: "bottom 40%",
        scrub: 0.6,
        onUpdate: (self) => {
          gsap.set(line, {
            xPercent: self.progress * 100,
            opacity: self.progress > 0 && self.progress < 1 ? 1 : 0.3,
          })
          const active = Math.min(
            statements.length - 1,
            Math.floor(self.progress * statements.length),
          )
          statements.forEach((el, i) => el.toggleAttribute("data-lit", i === active))
        },
      })
    },
    { scope },
  )

  return (
    <div ref={scope} className="group/gaze relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-8 h-px overflow-hidden"
      >
        <div
          data-gaze-line
          className="h-px w-1/3 -translate-x-full bg-[linear-gradient(90deg,transparent,#FF4D1F,transparent)] opacity-30"
        />
      </div>
      {children}
    </div>
  )
}
