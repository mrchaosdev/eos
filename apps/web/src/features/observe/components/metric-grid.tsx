import { formatBytes, formatCount, formatNative } from "@/lib/format/units"
import { formatRelativeTime, formatUtc } from "@/lib/format/time"

import type { Observation } from "../schemas/observation"
import { SourceTag } from "./source-tag"

type Metric = {
  label: string
  value: string
  hint?: string
  source: "rpc" | "explorer" | "sample"
  title?: string
}

export function MetricGrid({ observation }: { observation: Observation }) {
  const { chain, activity, kind } = observation
  const unavailable = "—"

  const metrics: Metric[] = [
    { label: "Native balance", value: formatNative(chain.nativeBalanceWei), source: "rpc" },
    {
      label: kind === "contract" ? "Contracts created (nonce)" : "Transactions sent",
      value: formatCount(chain.nonce),
      hint: "Account nonce",
      source: "rpc",
    },
    {
      label: "Bytecode",
      value: chain.bytecodeSize > 0 ? formatBytes(chain.bytecodeSize) : "None",
      hint: chain.isDelegated
        ? "EIP-7702 delegation"
        : kind === "contract"
          ? "Deployed contract"
          : "Externally owned",
      source: "rpc",
    },
    {
      label: "Counterparties",
      value: activity ? formatCount(activity.counterparties) : unavailable,
      hint: activity ? `in last ${activity.sampleSize} txs` : "Explorer unavailable",
      source: "sample",
    },
    {
      label: "Contracts interacted",
      value: activity ? formatCount(activity.contractsInteracted) : unavailable,
      hint: activity ? `in last ${activity.sampleSize} txs` : "Explorer unavailable",
      source: "sample",
    },
    {
      label: "Last seen",
      value: activity?.lastSeenInSample
        ? formatRelativeTime(activity.lastSeenInSample)
        : unavailable,
      title: activity?.lastSeenInSample ? formatUtc(activity.lastSeenInSample) : undefined,
      hint: activity?.firstSeenInSample
        ? `oldest in sample ${formatRelativeTime(activity.firstSeenInSample)}`
        : activity
          ? "No indexed transactions"
          : "Explorer unavailable",
      source: "sample",
    },
  ]

  return (
    <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col gap-1.5 bg-obsidian p-4 md:p-5">
          <dt className="flex items-center justify-between gap-2">
            <span className="eos-label">{metric.label}</span>
            <SourceTag source={metric.source} />
          </dt>
          <dd className="font-mono text-xl text-bone tabular-nums" title={metric.title}>
            {metric.value}
          </dd>
          {metric.hint ? <dd className="text-xs text-bone-muted">{metric.hint}</dd> : null}
        </div>
      ))}
    </dl>
  )
}
