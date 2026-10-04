"use client"

import { Tabs as TabsPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/cn"

export const Tabs = TabsPrimitive.Root

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        "eos-scrollbar flex w-full items-center gap-1 overflow-x-auto border-b border-iron",
        className,
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "relative -mb-px shrink-0 border-b-2 border-transparent px-3 py-2.5 font-mono text-[0.6875rem] tracking-[0.18em] text-bone-muted uppercase",
        "transition-colors duration-150 hover:text-bone",
        "data-[state=active]:border-ember data-[state=active]:text-bone",
        "focus-visible:outline-offset-[-2px]",
        className,
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn("pt-5 focus-visible:outline-none", className)}
      {...props}
    />
  )
}
