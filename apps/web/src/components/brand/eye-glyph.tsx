"use client"

import Image from "next/image"

import { useEyeMode, type EyeMode } from "@/lib/eye/eye-state"
import { cn } from "@/lib/cn"

const modeLabel: Record<EyeMode, string> = {
  dormant: "Idle",
  focus: "Focused",
  scanning: "Observing",
  result: "Observation ready",
  pending: "Transaction pending",
  confirmed: "Transaction confirmed",
  error: "Signal lost",
}

const modeFilter: Record<EyeMode, string> = {
  dormant: "brightness(0.85)",
  focus: "brightness(1.05)",
  scanning: "brightness(1.1)",
  result: "brightness(1.15)",
  pending: "brightness(1)",
  confirmed: "brightness(1.35)",
  error: "brightness(0.7) saturate(0.6) sepia(0.4) hue-rotate(-12deg)",
}

/**
 * The EoS emblem as the app shell's status glyph: it brightens on result, flares on
 * confirmation, pulses while a transaction is pending, gets a scan line while observing
 * and dims to blood on error.
 */
export function EyeGlyph({
  className,
  showLabel = false,
}: {
  className?: string
  showLabel?: boolean
}) {
  const mode = useEyeMode()

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative inline-block size-9 shrink-0 overflow-hidden"
        data-mode={mode}
        aria-hidden="true"
      >
        <Image
          src="/brand/eos-mark-128.webp"
          alt=""
          fill
          sizes="72px"
          className={cn(
            "object-contain transition-[filter] duration-500 ease-(--ease-ui)",
            mode === "pending" && "animate-pulse-ember",
          )}
          style={{ filter: modeFilter[mode] }}
        />
        <span
          className="absolute inset-0 rounded-full border border-inferno transition-[opacity,transform] duration-500"
          style={{
            opacity: mode === "confirmed" ? 0.9 : 0,
            transform: `scale(${mode === "confirmed" ? 1 : 0.6})`,
          }}
        />
        {mode === "scanning" ? (
          <span className="absolute inset-x-0 top-1/2 h-px animate-scan bg-ember shadow-[0_0_6px_#ff4d1f]" />
        ) : null}
      </span>
      {showLabel ? <span className="eos-label">{modeLabel[mode]}</span> : null}
      <span className="sr-only" aria-live="polite">
        {modeLabel[mode]}
      </span>
    </span>
  )
}
