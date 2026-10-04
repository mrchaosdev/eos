"use client"

import { useRef, type ReactNode } from "react"

import { eyeState } from "@/lib/eye/eye-state"
import { gsap, useGSAP } from "@/lib/motion/gsap"
import { prefersReducedMotion } from "@/lib/motion/reduced-motion"

/**
 * Wraps a CTA: hovering focuses the Eye (iris brightens, pupil contracts) and the element
 * leans up to 3px toward the pointer. Desktop fine pointers only; never scales.
 */
export function EyeFocusTarget({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return
      const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power2.out" })
      const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power2.out" })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        xTo(((e.clientX - (r.left + r.width / 2)) / r.width) * 6)
        yTo(((e.clientY - (r.top + r.height / 2)) / r.height) * 6)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerleave", leave)
      return () => {
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerleave", leave)
      }
    },
    { scope: ref },
  )

  return (
    <span
      ref={ref}
      className={className ?? "inline-flex"}
      onPointerEnter={() => eyeState.get() === "dormant" && eyeState.set("focus")}
      onPointerLeave={() => eyeState.get() === "focus" && eyeState.set("dormant")}
      onFocus={() => eyeState.get() === "dormant" && eyeState.set("focus")}
      onBlur={() => eyeState.get() === "focus" && eyeState.set("dormant")}
    >
      {children}
    </span>
  )
}
