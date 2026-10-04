"use client"

import { useEffect } from "react"

/**
 * Flips `data-scrolled` on the header once the page leaves the top, so the bar can go from
 * transparent-over-hero to solid obsidian with a hairline (DESIGN_SYSTEM §6).
 */
export function HeaderScrollState({ targetId }: { targetId: string }) {
  useEffect(() => {
    const header = document.getElementById(targetId)
    if (!header) return
    const update = () => header.toggleAttribute("data-scrolled", window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [targetId])
  return null
}
