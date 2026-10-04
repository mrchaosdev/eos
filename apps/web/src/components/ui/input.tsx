import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-md border border-iron bg-obsidian px-3.5 text-sm text-bone",
        "placeholder:text-bone-muted/60",
        "transition-[border-color,box-shadow] duration-150 ease-(--ease-ui)",
        "focus-visible:border-ember/70 focus-visible:shadow-[0_0_0_3px_rgba(255,77,31,0.12)] focus-visible:outline-none",
        "aria-invalid:border-danger/80",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}
