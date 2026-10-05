import {
  ArrowDownToLineIcon,
  CoinsIcon,
  FileCode2Icon,
  FlameIcon,
  RepeatIcon,
  TriangleAlertIcon,
  XCircleIcon,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { explorerHref } from "@/components/web3/explorer-link"
import { cn } from "@/lib/cn"
import { truncateAddress } from "@/lib/format/address"
import { formatRelativeTime, formatUtc } from "@/lib/format/time"
import type { NetworkSignalKind } from "@/server/network/normalize-network"
import { readNetworkActivity } from "@/server/network/network-stats"

import { DashboardPanel } from "./dashboard-panel"

const kindMeta: Record<
  NetworkSignalKind,
  {
    icon: LucideIcon
    tag: string
    tone: "ember" | "info" | "ok" | "warn" | "danger"
    tile: string
  }
> = {
  "large-transfer": {
    icon: CoinsIcon,
    tag: "Transfer",
    tone: "warn",
    tile: "bg-warn/12 text-warn",
  },
  "contract-created": {
    icon: FileCode2Icon,
    tag: "Contract",
    tone: "info",
    tile: "bg-info/12 text-info",
  },
  failed: {
    icon: XCircleIcon,
    tag: "Failed",
    tone: "danger",
    tile: "bg-blood/30 text-[#f08074]",
  },
  "value-transfer": {
    icon: ArrowDownToLineIcon,
    tag: "Transfer",
    tone: "ok",
    tile: "bg-ok/12 text-ok",
  },
  "repeated-sender": {
    icon: RepeatIcon,
    tag: "Activity",
    tone: "ember",
    tile: "bg-ember/12 text-inferno",
  },
  "hot-contract": {
    icon: FlameIcon,
    tag: "Hotspot",
    tone: "ember",
    tile: "bg-ember/12 text-inferno",
  },
}

/**
 * Live signals over the latest page of network transactions. Each row names its evidence
 * (the transaction or the sender) and describes what happened, never intent.
 */
export async function NetworkSignals({ limit = 6 }: { limit?: number }) {
  const activity = await readNetworkActivity()

  return (
    <DashboardPanel
      title="Signals"
      meta={
        activity.ok ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.2em] text-ember uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 animate-pulse-ember rounded-full bg-ember"
            />
            Live
          </span>
        ) : null
      }
      action={
        <Link
          href="/#chamber-title"
          className="text-xs text-bone-muted transition-colors hover:text-bone"
        >
          Rules →
        </Link>
      }
    >
      {!activity.ok ? (
        <p className="flex items-start gap-2 px-5 pb-5 text-sm text-warn">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          The explorer did not respond, so live signals are unavailable right now.
        </p>
      ) : activity.signals.length === 0 ? (
        <div className="px-5 pb-5">
          <p className="text-sm text-bone">Quiet sample.</p>
          <p className="mt-1 text-xs text-bone-muted">
            None of the {activity.items.length} latest transactions crossed a signal threshold.
          </p>
        </div>
      ) : (
        <ul className="px-2 pb-2">
          {activity.signals.slice(0, limit).map((signal) => {
            const meta = kindMeta[signal.kind]
            const Icon = meta.icon
            const href = explorerHref(
              signal.hash ? { tx: signal.hash } : { address: signal.address },
            )
            return (
              <li key={`${signal.kind}-${signal.hash ?? signal.address}`}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[10px] px-3 py-3 transition-colors duration-150 hover:bg-ash/60"
                >
                  <span
                    className={cn(
                      "inline-flex size-10 shrink-0 items-center justify-center rounded-full",
                      meta.tile,
                    )}
                  >
                    <Icon className="size-[1.125rem]" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[0.8125rem] font-medium text-bone">
                        {signal.title}
                      </span>
                      <Badge tone={meta.tone}>{meta.tag}</Badge>
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-3 text-xs text-bone-muted">
                      <span className="font-mono" title={signal.hash ?? signal.address}>
                        {truncateAddress(signal.hash ?? signal.address, 6, 4)}
                      </span>
                      <span className="truncate text-bone/80">{signal.detail}</span>
                    </span>
                  </span>
                  {signal.timestamp ? (
                    <time
                      dateTime={signal.timestamp}
                      title={formatUtc(signal.timestamp)}
                      className="shrink-0 self-end text-[0.6875rem] whitespace-nowrap text-bone-muted"
                    >
                      {formatRelativeTime(signal.timestamp)}
                    </time>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      )}
      {activity.ok ? (
        <p className="border-t border-iron/70 px-5 py-3 text-[0.6875rem] text-bone-muted">
          From the latest {activity.items.length} user transactions · Explorer
        </p>
      ) : null}
    </DashboardPanel>
  )
}

export function NetworkSignalsSkeleton() {
  return (
    <DashboardPanel title="Signals">
      <div className="space-y-4 px-5 pb-5" aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-36" />
              <Skeleton className="h-3 w-full" />
            </div>
          </div>
        ))}
      </div>
    </DashboardPanel>
  )
}
