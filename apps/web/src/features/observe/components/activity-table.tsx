import { ArrowDownLeftIcon, ArrowUpRightIcon, RepeatIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Address } from "@/components/web3/address"
import { formatNative } from "@/lib/format/units"
import { formatRelativeTime, formatUtc } from "@/lib/format/time"

import type { ActivityItem } from "../schemas/observation"

const directionIcon = { out: ArrowUpRightIcon, in: ArrowDownLeftIcon, self: RepeatIcon }

export function ActivityTable({ items, limit }: { items: ActivityItem[]; limit?: number }) {
  if (items.length === 0) {
    return (
      <div className="rounded-[12px] border border-dashed border-iron p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-bone uppercase">
          No observable activity found.
        </p>
        <p className="mt-1 text-sm text-bone-muted">
          The explorer has no indexed transactions for this address yet.
        </p>
      </div>
    )
  }
  const rows = limit ? items.slice(0, limit) : items

  return (
    <div className="eos-scrollbar overflow-x-auto rounded-[12px] border border-iron">
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="sr-only">Recent transactions, most recent first</caption>
        <thead className="border-b border-iron bg-ash/60">
          <tr className="eos-label">
            <th scope="col" className="px-4 py-3 font-normal">
              Method
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Hash
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Counterparty
            </th>
            <th scope="col" className="px-4 py-3 text-right font-normal">
              Value
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Status
            </th>
            <th scope="col" className="px-4 py-3 text-right font-normal">
              Time
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((tx) => {
            const Icon = directionIcon[tx.direction]
            return (
              <tr
                key={tx.hash}
                className="border-b border-iron/60 transition-colors last:border-0 hover:bg-ash/50"
              >
                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center gap-2">
                    <Icon
                      className={
                        tx.direction === "in" ? "size-3.5 text-ok" : "size-3.5 text-bone-muted"
                      }
                      aria-label={
                        tx.direction === "in"
                          ? "Incoming"
                          : tx.direction === "out"
                            ? "Outgoing"
                            : "Self"
                      }
                    />
                    <span className="max-w-36 truncate font-mono text-[0.8125rem] text-bone">
                      {tx.createdContract ? "Contract creation" : (tx.method ?? "transfer")}
                    </span>
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <Address value={tx.hash} kind="tx" copy={false} />
                </td>
                <td className="px-4 py-3.5">
                  {tx.createdContract ? (
                    <Address value={tx.createdContract} copy={false} />
                  ) : tx.counterparty ? (
                    <span className="flex flex-col">
                      <Address value={tx.counterparty} copy={false} />
                      {tx.counterpartyName ? (
                        <span className="text-xs text-bone-muted">{tx.counterpartyName}</span>
                      ) : null}
                    </span>
                  ) : (
                    <span className="text-bone-muted">—</span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-[0.8125rem] text-bone tabular-nums">
                  {BigInt(tx.valueWei) === 0n ? (
                    <span className="text-bone-muted">0</span>
                  ) : (
                    formatNative(tx.valueWei)
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <Badge
                    tone={
                      tx.status === "success" ? "ok" : tx.status === "failed" ? "danger" : "neutral"
                    }
                  >
                    {tx.status}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-right text-xs whitespace-nowrap text-bone-muted">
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
          })}
        </tbody>
      </table>
    </div>
  )
}
