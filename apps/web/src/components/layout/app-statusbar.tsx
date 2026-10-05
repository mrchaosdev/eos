import Link from "next/link"

import { NETWORK_LABEL, robinhoodTestnet } from "@/lib/chain/chains"

/** Thin footer strip of the app shell, as in the dashboard showcase. Facts only. */
export function AppStatusbar() {
  return (
    <footer className="border-t border-iron/70 bg-void/80">
      <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="flex items-center gap-3 font-mono text-[0.625rem] tracking-[0.32em] text-bone-muted uppercase">
          <span className="text-bone">EoS</span>
          <span aria-hidden="true" className="h-3 w-px bg-iron" />
          The Eye Sees the Chain
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.625rem] tracking-[0.2em] text-bone-muted uppercase">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
            {NETWORK_LABEL}
          </span>
          <span>Chain {robinhoodTestnet.id}</span>
          <Link href="/status" className="transition-colors hover:text-bone">
            Status
          </Link>
        </p>
      </div>
    </footer>
  )
}
