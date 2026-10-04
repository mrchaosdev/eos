import Image from "next/image"

import { cn } from "@/lib/cn"

/**
 * Static Evil Eye — one frame rendered from the same shader (scripts/render-eye-poster.mjs).
 * Shown for reduced motion, no WebGL, context loss and the pre-hydration frame; the live
 * canvas fades in on top at the same position and scale.
 */
export function EyeFallback({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("absolute inset-0 overflow-hidden bg-void", className)}>
      <div className="eos-eye-poster">
        <Image
          src="/brand/eos-evil-eye-poster.webp"
          alt=""
          fill
          priority
          sizes="200vh"
          className="object-cover"
        />
      </div>
    </div>
  )
}
