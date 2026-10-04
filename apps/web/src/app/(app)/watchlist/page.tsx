import type { Metadata } from "next"

import { ObserveForm } from "@/features/observe/components/observe-form"
import { WatchlistList } from "@/features/watchlist/components/watchlist-list"

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Targets you keep in the Eye. Stored only in this browser.",
}

export default function WatchlistPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-2xl">
        <p className="eos-label text-ember">Watchlist</p>
        <h1 className="eos-display mt-3 text-h3 text-bone">Kept in the Eye.</h1>
        <p className="mt-3 text-bone-muted">
          Saved targets live in this browser only — no account, nothing sent to a server. Open one
          to re-observe it live.
        </p>
      </header>
      <WatchlistList variant="page" />
      <div className="max-w-2xl border-t border-iron pt-8">
        <p className="eos-label mb-4 text-bone">Add a target</p>
        <ObserveForm size="md" />
      </div>
    </div>
  )
}
