"use client"

import { RotateCcwIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main
      id="main"
      role="alert"
      className="flex min-h-svh flex-col items-center justify-center px-4 text-center"
    >
      <p className="eos-label text-ember">Error</p>
      <h1 className="eos-display mt-3 text-h3 text-bone">The Eye lost the signal.</h1>
      <p className="mt-3 max-w-md text-bone-muted">
        This view failed to render. Retrying usually restores it.
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="molten" onClick={reset}>
          <RotateCcwIcon aria-hidden="true" /> Retry
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Home</Link>
        </Button>
      </div>
      {error.digest ? (
        <p className="mt-6 font-mono text-xs text-bone-muted">ref: {error.digest}</p>
      ) : null}
    </main>
  )
}
