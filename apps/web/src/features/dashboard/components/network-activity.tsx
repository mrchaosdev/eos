import {
  ArrowLeftRightIcon,
  ArrowUpRightIcon,
  FileCode2Icon,
  SendIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { explorerHref } from "@/components/web3/explorer-link"
import { SourceTag } from "@/features/observe/components/source-tag"
import { explorerUrls } from "@/lib/chain/explorers"
import { cn } from "@/lib/cn"
import { truncateAddress } from "@/lib/format/address"
import { formatRelativeTime, formatUtc } from "@/lib/format/time"
import { formatNative } from "@/lib/format/units"
import type { NetworkTx, NetworkTxKind } from "@/server/network/normalize-network"
import { readNetworkActivity } from "@/server/network/network-stats"

import { DashboardPanel } from "./dashboard-panel"

const kindMeta: Record<NetworkTxKind, { label: string; icon: typeof SendIcon; tone: string }> = {
  transfer: { label: "Transfer", icon: SendIcon, tone: "text-ok" },
  call: { label: "Call", icon: ArrowLeftRightIcon, tone: "text-inferno" },
  create: { label: "Create", icon: FileCode2Icon, tone: "text-info" },
}

/** The latest user transactions across the whole network, straight from the explorer index. */
export async function NetworkActivity({ limit = 9 }: { limit?: number }) {
  const activity = await readNetworkActivity()

  return (
    <DashboardPanel
      title="Recent activity"
      className="h-full"
      meta={<SourceTag source="explorer" />}
      action={
        <a
          href={explorerUrls.home}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-bone-muted transition-colors hover:text-bone"
        >
          Explorer <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
        </a>
      }
    >
      {!activity.ok ? (
        <p className="flex items-start gap-2 p-5 text-sm text-warn">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          The explorer did not respond, so recent network activity is unavailable right now.
        </p>
      ) : activity.items.length === 0 ? (
        <p className="p-5 text-sm text-bone-muted">No transactions indexed yet.</p>
      ) : (
        // @container: the From column only shows when the panel itself has room for it,
        // whichever grid column it lands in.
        <div className="eos-scrollbar @container overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-xs">
            <thead>
              <tr className="font-mono text-[0.625rem] tracking-[0.18em] text-bone-muted uppercase">
                <th scope="col" className="py-2.5 pr-2 pl-4 font-normal">
                  Type
                </th>
                <th scope="col" className="px-2 py-2.5 font-normal">
                  Hash
                </th>
                <th scope="col" className="hidden px-2 py-2.5 font-normal @[600px]:table-cell">
                  From
                </th>
                <th scope="col" className="px-2 py-2.5 font-normal">
                  To
                </th>
                <th scope="col" className="px-2 py-2.5 text-right font-normal">
                  Value
                </th>
                <th scope="col" className="py-2.5 pr-4 pl-2 text-right font-normal">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {activity.items.slice(0, limit).map((tx) => (
                <ActivityRow key={tx.hash} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardPanel>
  )
}

function ActivityRow({ tx }: { tx: NetworkTx }) {
  const meta = kindMeta[tx.kind]
  const Icon = meta.icon
  // Undecoded calls come back as a raw 4-byte selector; the type label reads better there.
  const label =
    tx.kind === "call" && tx.method && !tx.method.startsWith("0x") ? tx.method : meta.label
  return (
    <tr className="border-t border-iron/60 whitespace-nowrap transition-colors duration-150 hover:bg-ash/60">
      <td className="py-2.5 pr-2 pl-4">
        <span className="inline-flex max-w-[7.5rem] items-center gap-2">
          <Icon className={cn("size-3.5 shrink-0", meta.tone)} aria-hidden="true" />
          <span className="truncate text-bone" title={label}>
            {label}
          </span>
          {tx.status === "failed" ? (
            <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-[#f08074] uppercase">
              failed
            </span>
          ) : null}
        </span>
      </td>
      <td className="px-2 py-2.5">
        <a
          href={explorerHref({ tx: tx.hash })}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[#ff8a66] underline-offset-4 hover:underline"
          title={tx.hash}
        >
          {truncateAddress(tx.hash, 6, 4)}
        </a>
      </td>
      <td
        className="hidden px-2 py-2.5 font-mono text-bone-muted @[600px]:table-cell"
        title={tx.from}
      >
        {truncateAddress(tx.from, 6, 4)}
      </td>
      <td className="px-2 py-2.5 text-bone-muted" title={tx.to ?? undefined}>
        {tx.toName ? (
          <span className="block max-w-[7rem] truncate text-bone">{tx.toName}</span>
        ) : tx.to ? (
          <span className="font-mono">{truncateAddress(tx.to, 6, 4)}</span>
        ) : (
          "—"
        )}
      </td>
      <td className="px-2 py-2.5 text-right font-mono whitespace-nowrap text-bone tabular-nums">
        {tx.valueWei === "0" ? (
          <span className="text-bone-muted">—</span>
        ) : (
          formatNative(tx.valueWei)
        )}
      </td>
      <td className="py-2.5 pr-4 pl-2 text-right whitespace-nowrap text-bone-muted">
        {tx.timestamp ? (
          <time dateTime={tx.timestamp} title={formatUtc(tx.timestamp)}>
            {formatRelativeTime(tx.timestamp)}
          </time>
        ) : (
          "pending"
        )}
      </td>
    </tr>
  )
}

export function NetworkActivitySkeleton() {
  return (
    <DashboardPanel title="Recent activity">
      <div className="space-y-3 p-5" aria-busy="true">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-5 w-full" />
        ))}
      </div>
    </DashboardPanel>
  )
}
