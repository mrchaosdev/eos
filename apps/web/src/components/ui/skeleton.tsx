import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

/** Neutral shimmer — never bright orange across the screen. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "animate-shimmer rounded-md bg-[linear-gradient(90deg,var(--eos-ash)_0%,var(--eos-iron)_50%,var(--eos-ash)_100%)] bg-size-[200%_100%]",
        className,
      )}
      {...props}
    />
  )
}
