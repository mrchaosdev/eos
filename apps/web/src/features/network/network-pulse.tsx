import { Skeleton } from "@/components/ui/skeleton"
import { formatCount } from "@/lib/format/units"
import { formatUtc } from "@/lib/format/time"
import { readNetworkSnapshot } from "@/server/network/network-stats"

/**
 * Real Robinhood Chain testnet figures, labelled with source and fetch time.
 * The only “live” numbers on the marketing page — and they are actually live.
 */
export async function NetworkPulse() {
  const snapshot = await readNetworkSnapshot()
  const { rpc, explorer } = snapshot

  const items = [
    {
      label: "Latest block",
      value: rpc.ok ? formatCount(rpc.blockNumber) : "unavailable",
      source: "RPC",
    },
    {
      label: "Gas price",
      value: rpc.ok ? `${rpc.gasPriceGwei} gwei` : "unavailable",
      source: "RPC",
    },
    {
      label: "Transactions today",
      value:
        explorer.ok && explorer.transactionsToday
          ? formatCount(explorer.transactionsToday)
          : "unavailable",
      source: "Explorer",
    },
    {
      label: "Addresses indexed",
      value:
        explorer.ok && explorer.totalAddresses
          ? formatCount(explorer.totalAddresses)
          : "unavailable",
      source: "Explorer",
    },
  ]

  return (
    <div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-iron bg-iron lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="bg-obsidian px-4 py-3.5">
            <dt className="eos-label flex items-center justify-between gap-2">
              {item.label}
              <span className="text-[0.5625rem] text-ok/80">{item.source}</span>
            </dt>
            <dd className="mt-1 font-mono text-base text-bone tabular-nums">{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-bone-muted/80">
        Robinhood Chain testnet · fetched {formatUtc(snapshot.fetchedAt)} · refreshes every 30s
      </p>
    </div>
  )
}

export function NetworkPulseSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-iron bg-iron lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="space-y-2 bg-obsidian px-4 py-3.5">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-20" />
        </div>
      ))}
    </div>
  )
}
