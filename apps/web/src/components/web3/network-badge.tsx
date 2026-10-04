"use client"

import { useConnection } from "wagmi"

import { isSupportedChainId, NETWORK_LABEL } from "@/lib/chain/chains"
import { cn } from "@/lib/cn"

/** Status is carried by text, not just the dot colour. */
export function NetworkBadge({ className }: { className?: string }) {
  const { chainId, isConnected } = useConnection()
  const wrong = isConnected && !isSupportedChainId(chainId)

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.16em] uppercase",
        wrong ? "border-warn/50 text-warn" : "border-iron text-bone-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          wrong ? "bg-warn" : "bg-ok shadow-[0_0_8px_rgba(143,175,135,0.8)]",
        )}
      />
      {wrong ? "Wrong network" : NETWORK_LABEL}
    </span>
  )
}
