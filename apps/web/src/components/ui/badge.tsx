import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[0.625rem] leading-4 font-medium tracking-[0.16em] whitespace-nowrap uppercase",
  {
    variants: {
      tone: {
        neutral: "border-iron bg-ash text-bone-muted",
        ember: "border-ember/40 bg-ember/10 text-[#ff8a66]",
        ok: "border-ok/35 bg-ok/10 text-ok",
        info: "border-info/35 bg-info/10 text-info",
        warn: "border-warn/40 bg-warn/10 text-warn",
        danger: "border-danger/45 bg-blood-deep/50 text-[#f08074]",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

export function Badge({
  className,
  tone,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />
}
