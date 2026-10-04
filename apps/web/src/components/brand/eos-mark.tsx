import Image from "next/image"

import { cn } from "@/lib/cn"

/** The EoS emblem from the brand pack (assets/brand/eos-logo-mark.png). */
export function EosMark({
  className,
  title = "EoS",
  priority = false,
}: {
  className?: string
  /** Accessible name; pass "" when the mark sits next to visible “EoS” text. */
  title?: string
  priority?: boolean
}) {
  return (
    <span className={cn("relative inline-block size-6 shrink-0", className)}>
      <Image
        src="/brand/eos-mark-128.webp"
        alt={title}
        aria-hidden={title === "" ? true : undefined}
        fill
        sizes="64px"
        priority={priority}
        className="object-contain"
      />
    </span>
  )
}

/** Horizontal lockup from the brand pack (eos-wordmark-v2): emblem + EoS + tagline. */
export function EosWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("relative block aspect-[900/309] h-10", className)}>
      <Image
        src="/brand/eos-wordmark.webp"
        alt="EoS — The Eye Sees the Chain"
        fill
        priority
        sizes="160px"
        className="object-contain object-left"
      />
    </span>
  )
}
