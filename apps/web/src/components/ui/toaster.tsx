"use client"

import { Toaster as Sonner } from "sonner"

/** Toast copy pattern: uppercase title (“TARGET ADDED TO WATCHLIST”) + human second line. */
export function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      gap={10}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-[12px] !border !border-iron !bg-ash !text-bone !shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)]",
          title: "!font-mono !text-[0.6875rem] !tracking-[0.18em] !uppercase",
          description: "!text-bone-muted !text-[0.8125rem]",
          actionButton: "!bg-ember !text-primary-foreground",
          success: "[&_[data-icon]]:!text-ok",
          error: "!border-blood/70 [&_[data-icon]]:!text-danger",
        },
      }}
    />
  )
}
