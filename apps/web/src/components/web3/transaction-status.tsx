import { CheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/cn"

import { Address } from "./address"

export type TransactionPhase =
  "ready" | "signing" | "submitted" | "confirming" | "confirmed" | "failed"

const steps: { phase: Exclude<TransactionPhase, "failed">; label: string }[] = [
  { phase: "ready", label: "Ready" },
  { phase: "signing", label: "Sign in wallet" },
  { phase: "submitted", label: "Submitted" },
  { phase: "confirming", label: "Confirming" },
  { phase: "confirmed", label: "Confirmed" },
]

const order: Record<TransactionPhase, number> = {
  ready: 0,
  signing: 1,
  submitted: 2,
  confirming: 3,
  confirmed: 4,
  failed: -1,
}

/**
 * READY → SIGN IN WALLET → SUBMITTED → CONFIRMING → CONFIRMED, announced via aria-live.
 * Specific states only — never an endless spinner.
 */
export function TransactionStatus({
  phase,
  hash,
  failedAt,
  className,
}: {
  phase: TransactionPhase
  hash?: `0x${string}`
  /** The step that was active when the flow failed. */
  failedAt?: Exclude<TransactionPhase, "failed" | "confirmed">
  className?: string
}) {
  const current = phase === "failed" ? order[failedAt ?? "signing"] : order[phase]
  const liveLabel =
    phase === "failed"
      ? "Transaction failed"
      : (steps.find((s) => s.phase === phase)?.label ?? phase)

  return (
    <div className={cn("space-y-3", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Transaction progress">
        {steps.map((step, index) => {
          const done = phase !== "failed" && index < current
          const active = index === current
          const failed = phase === "failed" && active
          const confirmedFinal = phase === "confirmed" && step.phase === "confirmed"
          return (
            <li key={step.phase} className="flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[0.625rem] tracking-[0.14em] uppercase",
                  done && "border-iron text-bone-muted",
                  active && !failed && !confirmedFinal && "border-ember/60 bg-ember/10 text-bone",
                  confirmedFinal && "border-ok/50 bg-ok/10 text-ok",
                  failed && "border-danger/60 bg-blood-deep/60 text-[#f08074]",
                  !done && !active && "border-iron/50 text-bone-muted/50",
                )}
                aria-current={active ? "step" : undefined}
              >
                {done || confirmedFinal ? (
                  <CheckIcon className="size-3" aria-hidden="true" />
                ) : null}
                {failed ? <XIcon className="size-3" aria-hidden="true" /> : null}
                {active && !failed && !confirmedFinal && phase !== "ready" ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-pulse-ember rounded-full bg-ember"
                  />
                ) : null}
                {step.label}
              </span>
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className="h-px w-3 bg-iron" />
              ) : null}
            </li>
          )
        })}
      </ol>
      <p className="sr-only" aria-live="polite">
        {liveLabel}
      </p>
      {hash ? (
        <p className="flex flex-wrap items-center gap-2 text-sm text-bone-muted">
          <span className="eos-label">Tx hash</span>
          <Address value={hash} kind="tx" />
        </p>
      ) : null}
    </div>
  )
}
