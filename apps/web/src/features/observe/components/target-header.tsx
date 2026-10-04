import { RefreshCwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/web3/copy-button"
import { ExplorerLink } from "@/components/web3/explorer-link"
import { WatchButton } from "@/features/watchlist/components/watch-button"
import { NETWORK_LABEL } from "@/lib/chain/chains"
import { formatRelativeTime, formatUtc } from "@/lib/format/time"

import type { Observation } from "../schemas/observation"

export function TargetHeader({
  observation,
  onRefresh,
  refreshing,
}: {
  observation: Observation
  onRefresh: () => void
  refreshing: boolean
}) {
  const { target, kind, explorer, chain } = observation
  const name = explorer.token?.name ?? explorer.name

  return (
    <header className="flex flex-col gap-5 border-b border-iron pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={kind === "contract" ? "ember" : "neutral"}>{kind}</Badge>
          {chain.isDelegated ? <Badge tone="info">EIP-7702</Badge> : null}
          {explorer.isVerified ? <Badge tone="ok">Verified source</Badge> : null}
          {explorer.token ? <Badge tone="info">{explorer.token.type}</Badge> : null}
          <Badge tone="neutral">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
            {NETWORK_LABEL}
          </Badge>
        </div>
        {name ? (
          <h1 className="font-display text-2xl tracking-[0.08em] text-bone sm:text-3xl">
            {name}
            {explorer.token?.symbol ? (
              <span className="ml-3 text-bone-muted">{explorer.token.symbol}</span>
            ) : null}
          </h1>
        ) : (
          <h1 className="sr-only">Observation of {target}</h1>
        )}
        <div className="flex min-w-0 items-center gap-1">
          <p className="min-w-0 font-mono text-sm break-all text-bone sm:text-base">{target}</p>
          <CopyButton value={target} label="Copy address" />
        </div>
        <p className="text-xs text-bone-muted">
          Observed{" "}
          <time dateTime={observation.observedAt} title={formatUtc(observation.observedAt)}>
            {formatRelativeTime(observation.observedAt)}
          </time>{" "}
          at block <span className="font-mono">{chain.blockNumber}</span>
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ExplorerLink address={target} className="mr-2" />
        <Button
          size="sm"
          variant="outline"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Refresh observation"
        >
          <RefreshCwIcon className={refreshing ? "animate-spin" : undefined} aria-hidden="true" />
          Refresh
        </Button>
        <WatchButton address={target} label={name} />
      </div>
    </header>
  )
}
