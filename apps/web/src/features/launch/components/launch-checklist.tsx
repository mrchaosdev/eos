"use client"

import { CheckIcon, CircleIcon } from "lucide-react"
import { useConnection } from "wagmi"

import { isSupportedChainId } from "@/lib/chain/chains"
import { cn } from "@/lib/cn"

import { launchConfig } from "../launch-config"

type Item = { label: string; done: boolean; note: string }

/** Wallet/network rows are live; the rest reflect configuration set after each real step. */
export function LaunchChecklist() {
  const { isConnected, chainId } = useConnection()
  const { links, tokenAddress, hasProjectUrl } = launchConfig

  const items: Item[] = [
    {
      label: "Wallet connected",
      done: isConnected,
      note: isConnected ? "Live from your wallet" : "Connect from the header",
    },
    {
      label: "Robinhood testnet selected",
      done: isConnected && isSupportedChainId(chainId),
      note: isConnected
        ? isSupportedChainId(chainId)
          ? "Chain 46630"
          : "Switch network in the header"
        : "Requires a wallet",
    },
    { label: "Product MVP online", done: true, note: "You are using it" },
    {
      label: "Public social account linked",
      done: Boolean(links.x),
      note: links.x ?? "Set NEXT_PUBLIC_X_URL",
    },
    {
      label: "Public repository linked",
      done: Boolean(links.github),
      note: links.github ?? "Set NEXT_PUBLIC_GITHUB_URL",
    },
    {
      label: "Token/project launched on vibe/vibe",
      done: Boolean(tokenAddress && hasProjectUrl),
      note: tokenAddress
        ? hasProjectUrl
          ? "Curve link configured"
          : "Token set · add project URL"
        : "Set NEXT_PUBLIC_EOS_TOKEN_ADDRESS",
    },
    {
      label: "Showcase post prepared",
      done: Boolean(links.showcase),
      note: links.showcase ?? "Set NEXT_PUBLIC_SHOWCASE_URL",
    },
  ]

  const doneCount = items.filter((i) => i.done).length
  const progress = Math.round((doneCount / items.length) * 100)
  const next = items.find((item) => !item.done)

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="eos-label">Launch readiness</p>
          <p className="font-mono text-xs text-bone tabular-nums">{doneCount} / {items.length}</p>
        </div>
        <div
          role="progressbar"
          aria-label="Launch checklist progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-1.5 overflow-hidden rounded-full bg-iron"
        >
          <div className="h-full rounded-full bg-gradient-to-r from-blood to-ember transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-bone-muted" aria-live="polite">
          {next ? <>Next: <span className="text-bone">{next.label}</span> <span className="text-iron">·</span> {next.note}</> : "All configured launch checks are complete."}
        </p>
      </div>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.label} className="flex items-start gap-3 rounded-md px-2 py-2.5">
            <span
              className={cn(
                "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border",
                item.done ? "border-ok/60 bg-ok/10 text-ok" : "border-iron text-bone-muted/50",
              )}
            >
              {item.done ? (
                <CheckIcon className="size-3" aria-hidden="true" />
              ) : (
                <CircleIcon className="size-2" aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0">
              <span className={cn("block text-sm", item.done ? "text-bone" : "text-bone-muted")}>
                {item.label}
                <span className="sr-only">{item.done ? " — complete" : " — not complete"}</span>
              </span>
              <span className="block truncate font-mono text-xs text-bone-muted/80">
                {item.note}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
