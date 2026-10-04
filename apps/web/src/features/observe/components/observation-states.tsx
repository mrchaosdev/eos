import { RotateCcwIcon } from "lucide-react"

import { EosMark } from "@/components/brand/eos-mark"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { errorCopy, type AppErrorCode } from "@/lib/errors/app-error"

export function ObservationSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Observing target">
      <div className="flex items-center gap-3">
        <EosMark className="size-6 animate-pulse-ember" title="" />
        <p className="eos-label text-bone" role="status">
          Observing…
        </p>
      </div>
      <div className="space-y-3 border-b border-iron pb-6">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-6 w-full max-w-xl" />
        <Skeleton className="h-4 w-56" />
      </div>
      <div className="grid gap-px overflow-hidden rounded-[14px] border border-iron bg-iron sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="space-y-3 bg-obsidian p-5">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-32" />
          </div>
        ))}
      </div>
      <Skeleton className="h-64 w-full" />
    </div>
  )
}

export function ObservationError({
  code,
  detail,
  requestId,
  onRetry,
}: {
  code: AppErrorCode
  detail?: string
  requestId?: string
  onRetry?: () => void
}) {
  const copy = errorCopy[code]
  return (
    <div
      role="alert"
      className="rounded-[14px] border border-blood/70 bg-[color-mix(in_oklab,var(--eos-blood-deep)_22%,var(--eos-obsidian))] p-6 md:p-8"
    >
      <p className="font-display text-2xl tracking-[0.08em] text-bone">{copy.title}</p>
      <p className="mt-2 text-bone-muted">{copy.description}</p>
      {onRetry ? (
        <Button variant="outline" className="mt-5" onClick={onRetry}>
          <RotateCcwIcon aria-hidden="true" /> Retry
        </Button>
      ) : null}
      {detail || requestId ? (
        <details className="mt-5 text-xs text-bone-muted">
          <summary className="cursor-pointer">Technical details</summary>
          <dl className="mt-2 space-y-1 font-mono">
            <div>code: {code}</div>
            {detail ? <div className="break-all">message: {detail}</div> : null}
            {requestId ? <div>requestId: {requestId}</div> : null}
          </dl>
        </details>
      ) : null}
    </div>
  )
}
