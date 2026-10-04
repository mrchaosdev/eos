import Link from "next/link"

import { EyeGlyph } from "@/components/brand/eye-glyph"
import { WatchlistList } from "@/features/watchlist/components/watchlist-list"
import { networkResources } from "@/lib/chain/chains"

/** App shell sidebar: the Eye shrinks to a status glyph; the watchlist is the navigation. */
export function AppSidebar() {
  return (
    <aside
      className="hidden w-[280px] shrink-0 border-r border-iron bg-obsidian/60 lg:block"
      aria-label="Watchlist"
    >
      <div className="sticky top-(--header-height) flex h-[calc(100svh-var(--header-height))] flex-col gap-6 overflow-y-auto p-5">
        <div className="rounded-[12px] border border-iron bg-void/60 p-3">
          <EyeGlyph showLabel />
        </div>
        <div className="min-h-0 flex-1">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="eos-label text-bone">Watchlist</h2>
            <Link href="/watchlist" className="eos-label hover:text-bone">
              All
            </Link>
          </div>
          <WatchlistList />
        </div>
        <div className="space-y-1 border-t border-iron pt-4 text-xs">
          <a
            href={networkResources.faucet}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-bone-muted hover:text-bone"
          >
            Testnet faucet ↗
          </a>
          <Link href="/status" className="block text-bone-muted hover:text-bone">
            Network status
          </Link>
        </div>
      </div>
    </aside>
  )
}
