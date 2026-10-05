import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { SourceTag } from "@/features/observe/components/source-tag"
import { cn } from "@/lib/cn"
import { formatCount } from "@/lib/format/units"
import type { DailyTransactions } from "@/server/network/normalize-network"
import { readDailyTransactions, readNetworkSnapshot } from "@/server/network/network-stats"

const UNAVAILABLE = "Unavailable"

/** Four live network cards. Each value is real or says it is unavailable — never a filler. */
export async function NetworkMetrics() {
  const [{ rpc, explorer }, daily] = await Promise.all([
    readNetworkSnapshot(),
    readDailyTransactions(),
  ])
  const blockTime =
    explorer.ok && explorer.averageBlockTimeMs !== null
      ? `${(explorer.averageBlockTimeMs / 1000).toFixed(2)} s avg block time`
      : "Block time unavailable"

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        index={0}
        label="Chain activity"
        live={explorer.ok}
        source="explorer"
        value={
          explorer.ok && explorer.transactionsToday
            ? formatCount(explorer.transactionsToday)
            : UNAVAILABLE
        }
        hint="Transactions · latest day"
        trend={daily?.changePct ?? null}
        trendHint="vs day before"
        chart={daily ? <DailyBars daily={daily} /> : null}
      />
      <MetricCard
        index={1}
        label="Latest block"
        live={rpc.ok}
        source="rpc"
        value={rpc.ok ? formatCount(rpc.blockNumber) : UNAVAILABLE}
        hint={blockTime}
      />
      <MetricCard
        index={2}
        label="Gas price"
        live={rpc.ok}
        source="rpc"
        value={rpc.ok ? `${rpc.gasPriceGwei} gwei` : UNAVAILABLE}
        hint={rpc.ok ? `RPC answered in ${rpc.latencyMs} ms` : "RPC did not respond"}
      />
      <MetricCard
        index={3}
        label="Addresses"
        live={explorer.ok}
        source="explorer"
        value={
          explorer.ok && explorer.totalAddresses
            ? formatCount(explorer.totalAddresses)
            : UNAVAILABLE
        }
        hint={
          explorer.ok && explorer.totalTransactions
            ? `${formatCount(explorer.totalTransactions)} transactions indexed`
            : "Indexed by the explorer"
        }
      />
    </div>
  )
}

function MetricCard({
  index,
  label,
  live,
  source,
  value,
  hint,
  trend,
  trendHint,
  chart,
}: {
  index: number
  label: string
  live: boolean
  source: "rpc" | "explorer"
  value: string
  hint: string
  trend?: number | null
  trendHint?: string
  chart?: ReactNode
}) {
  return (
    <article
      className="eos-rise group relative flex min-h-[148px] flex-col overflow-hidden rounded-[14px] border border-iron bg-obsidian/92 p-5 transition-[border-color,background-color] duration-300 hover:border-smoke hover:bg-ash/70"
      style={{ "--i": index } as React.CSSProperties}
    >
      <header className="flex items-center justify-between gap-2">
        <h3 className="font-mono text-[0.6875rem] tracking-[0.26em] text-bone uppercase">
          {label}
        </h3>
        <LiveTag live={live} />
      </header>
      <div className="mt-4 flex flex-1 items-start justify-between gap-3">
        <div className="min-w-0">
          <p
            className={cn(
              "font-mono text-2xl font-medium tracking-tight tabular-nums",
              value === UNAVAILABLE ? "text-base text-bone-muted" : "text-bone",
            )}
          >
            {value}
          </p>
          <p className="mt-1 truncate text-xs text-bone-muted">{hint}</p>
          {trend !== undefined && trend !== null ? (
            <p
              className={cn(
                "mt-2.5 inline-flex items-center gap-1 font-mono text-xs whitespace-nowrap tabular-nums",
                trend >= 0 ? "text-ok" : "text-[#f08074]",
              )}
            >
              {trend >= 0 ? (
                <ArrowUpIcon className="size-3" aria-hidden="true" />
              ) : (
                <ArrowDownIcon className="size-3" aria-hidden="true" />
              )}
              {Math.abs(trend).toFixed(1)}%<span className="text-bone-muted">· {trendHint}</span>
            </p>
          ) : null}
        </div>
        {chart}
      </div>
      <SourceTag source={source} className="absolute right-5 bottom-3 opacity-70" />
    </article>
  )
}

function LiveTag({ live }: { live: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.2em] uppercase",
        live ? "text-ember" : "text-bone-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          live ? "animate-pulse-ember bg-ember" : "bg-bone-muted/50",
        )}
      />
      {live ? "Live" : "Offline"}
    </span>
  )
}

/** Restrained bars: neutral history, ember only on the latest day. */
function DailyBars({ daily }: { daily: DailyTransactions }) {
  const max = Math.max(1, ...daily.days.map((d) => d.count))
  const first = daily.days[0]
  const last = daily.days.at(-1)
  return (
    <div
      role="img"
      aria-label={
        first && last
          ? `Daily transactions from ${first.date} to ${last.date}: ${formatCount(first.count)} to ${formatCount(last.count)}`
          : "Daily transactions"
      }
      className="mb-5 flex h-14 w-24 shrink-0 items-end gap-[3px] self-end"
    >
      {daily.days.map((d, i) => (
        <span
          key={d.date}
          title={`${d.date}: ${formatCount(d.count)} txs`}
          className={cn(
            "flex-1 rounded-t-[2px] transition-colors duration-300",
            i === daily.days.length - 1 ? "bg-ember" : "bg-ember/25 group-hover:bg-ember/40",
          )}
          style={{ height: `${Math.max(6, (d.count / max) * 100)}%` }}
        />
      ))}
    </div>
  )
}

export function NetworkMetricsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={i}
          className="min-h-[148px] space-y-4 rounded-[14px] border border-iron bg-obsidian p-5"
        >
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
      ))}
    </div>
  )
}
