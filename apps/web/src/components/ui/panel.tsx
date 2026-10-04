import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

/** Obsidian surfaces: matte, iron border, 14px radius, almost no shadow. */
export const panelVariants = cva("relative rounded-[14px] border bg-obsidian/92", {
  variants: {
    variant: {
      panel: "border-iron",
      interactive:
        "border-iron transition-[border-color,background-color] duration-200 hover:border-smoke hover:bg-ash/80",
      signal: "border-iron shadow-[inset_0_1px_0_0_rgba(255,77,31,0.18)]",
      danger:
        "border-blood/70 bg-[color-mix(in_oklab,var(--eos-blood-deep)_22%,var(--eos-obsidian))]",
      launch:
        "border-ember/35 shadow-[inset_0_0_40px_-18px_rgba(255,106,0,0.45),0_0_0_1px_rgba(255,77,31,0.06)]",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-5 md:p-6",
      lg: "p-6 md:p-8",
    },
  },
  defaultVariants: { variant: "panel", padding: "md" },
})

export function Panel({
  className,
  variant,
  padding,
  ...props
}: ComponentProps<"div"> & VariantProps<typeof panelVariants>) {
  return (
    <div
      data-slot="panel"
      className={cn(panelVariants({ variant, padding }), className)}
      {...props}
    />
  )
}

export function PanelHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mb-4 flex items-center justify-between gap-3 border-b border-iron/70 pb-3",
        className,
      )}
      {...props}
    />
  )
}

export function PanelTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-mono text-xs font-medium tracking-[0.22em] text-bone uppercase",
        className,
      )}
      {...props}
    />
  )
}
