import { Badge } from "@/components/ui/badge"
import { Address } from "@/components/web3/address"
import { cn } from "@/lib/cn"

import type { Signal, SignalSeverity } from "../schemas/observation"

const severityTone: Record<SignalSeverity, "neutral" | "info" | "warn" | "danger"> = {
  info: "neutral",
  low: "info",
  medium: "warn",
  high: "danger",
}

export function SignalCard({ signal }: { signal: Signal }) {
  return (
    <article
      className={cn(
        "rounded-[12px] border bg-obsidian p-4 md:p-5",
        signal.severity === "high"
          ? "border-blood/70"
          : signal.severity === "medium"
            ? "border-warn/30"
            : "border-iron",
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-mono text-xs tracking-[0.2em] text-bone uppercase">{signal.title}</h3>
        <Badge tone={severityTone[signal.severity]}>{signal.severity}</Badge>
      </header>
      <p className="mt-2 text-sm leading-relaxed text-bone-muted">{signal.explanation}</p>
      {signal.evidence.length > 0 ? (
        <dl className="mt-3 space-y-1.5 border-t border-iron/70 pt-3">
          {signal.evidence.map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-sm"
            >
              <dt className="eos-label">{item.label}</dt>
              <dd className="min-w-0 text-bone">
                {item.kind === "text" ? (
                  <span className="font-mono text-[0.8125rem] break-all">{item.value}</span>
                ) : (
                  <Address value={item.value} kind={item.kind === "tx" ? "tx" : "address"} />
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </article>
  )
}

export function SignalList({ signals, limit }: { signals: Signal[]; limit?: number }) {
  if (signals.length === 0) {
    return (
      <div className="rounded-[12px] border border-dashed border-iron p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-bone uppercase">
          No signals triggered.
        </p>
        <p className="mt-1 text-sm text-bone-muted">
          None of the deterministic rules matched the observed facts. That is a statement about the
          sample, not a guarantee of safety.
        </p>
      </div>
    )
  }
  const shown = limit ? signals.slice(0, limit) : signals
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {shown.map((signal) => (
        <SignalCard key={signal.id} signal={signal} />
      ))}
    </div>
  )
}
