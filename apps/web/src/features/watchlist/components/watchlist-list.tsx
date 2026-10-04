"use client"

import { XIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { truncateAddress } from "@/lib/format/address"
import { formatRelativeTime } from "@/lib/format/time"
import { cn } from "@/lib/cn"

import { useWatchlist, watchlist } from "../watchlist-store"

export function WatchlistList({ variant = "sidebar" }: { variant?: "sidebar" | "page" }) {
  const items = useWatchlist()
  const pathname = usePathname()

  if (items.length === 0) {
    return (
      <div
        className={cn(
          "rounded-md border border-dashed border-iron p-4",
          variant === "page" && "p-8 text-center",
        )}
      >
        <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-bone uppercase">
          Nothing is being watched.
        </p>
        <p className="mt-2 text-sm text-bone-muted">
          Add a wallet or contract to keep it in the Eye.
        </p>
      </div>
    )
  }

  return (
    <ul className={cn("space-y-1", variant === "page" && "grid gap-2 space-y-0 sm:grid-cols-2")}>
      {items.map((item) => {
        const href = `/observe/${item.address}`
        const active = pathname === href
        return (
          <li key={item.address} className="group relative">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col gap-0.5 rounded-md border px-3 py-2.5 pr-9 transition-colors",
                active
                  ? "border-ember/40 bg-ember/5"
                  : "border-transparent hover:border-iron hover:bg-ash",
                variant === "page" && "border-iron bg-obsidian py-4",
              )}
            >
              <span className="font-mono text-[0.8125rem] text-bone tabular-nums">
                {item.label ?? truncateAddress(item.address)}
              </span>
              <span className="text-xs text-bone-muted">
                {item.label ? `${truncateAddress(item.address)} · ` : ""}added{" "}
                {formatRelativeTime(item.createdAt)}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => watchlist.remove(item.address)}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-sm p-1 text-bone-muted opacity-60 transition-opacity group-hover:opacity-100 hover:text-bone focus-visible:opacity-100"
              aria-label={`Stop watching ${item.address}`}
            >
              <XIcon className="size-3.5" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
