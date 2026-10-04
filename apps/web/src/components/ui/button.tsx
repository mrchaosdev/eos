import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap select-none",
    "font-mono text-xs font-medium tracking-[0.18em] uppercase",
    "rounded-md border transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-(--ease-ui)",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember",
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /** Dark body, ember edge, warm internal glow on hover. Reserved for the main action. */
        molten: [
          "border-ember/70 bg-obsidian text-bone",
          "shadow-[inset_0_0_0_0_rgba(255,77,31,0)]",
          "hover:border-ember hover:bg-[color-mix(in_oklab,var(--eos-ember)_10%,var(--eos-obsidian))]",
          "hover:shadow-[inset_0_0_24px_-6px_rgba(255,106,0,0.55),0_0_0_1px_rgba(255,77,31,0.25)]",
          "active:translate-y-px",
        ],
        /** Solid ember — for the single most important confirm action in a flow. */
        ember: [
          "border-ember bg-ember text-primary-foreground",
          "hover:bg-inferno hover:border-inferno active:translate-y-px",
        ],
        outline: [
          "border-iron bg-transparent text-bone",
          "hover:border-smoke hover:bg-ash active:translate-y-px",
        ],
        ghost: [
          "border-transparent bg-transparent text-bone-muted",
          "hover:bg-ash hover:text-bone",
        ],
        danger: [
          "border-blood bg-blood-deep/60 text-bone",
          "hover:border-danger hover:bg-blood-deep active:translate-y-px",
        ],
        link: [
          "h-auto border-transparent bg-transparent p-0 tracking-[0.14em] text-bone-muted",
          "underline-offset-4 hover:text-bone hover:underline",
        ],
      },
      size: {
        sm: "h-8 px-3 text-[0.6875rem]",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-[0.8125rem]",
        icon: "size-9 p-0 tracking-normal",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
)

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
