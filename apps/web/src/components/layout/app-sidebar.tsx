import Image from "next/image"
import Link from "next/link"

import { EosWordmark } from "@/components/brand/eos-mark"
import { WatchlistList } from "@/features/watchlist/components/watchlist-list"

import { AppNav } from "./app-nav"

/** Dashboard sidebar: brand, primary navigation, then the watchlist as quick access. */
export function AppSidebar() {
  return (
    <aside
      className="hidden w-[248px] shrink-0 border-r border-iron/80 bg-obsidian/70 lg:block"
      aria-label="Sidebar"
    >
      <div className="sticky top-0 isolate flex h-svh flex-col overflow-hidden">
        {/* Lava pillar from the key visual, fading up into the obsidian. Decorative only. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[62%] [mask-image:linear-gradient(180deg,transparent,#000_45%)]"
        >
          <Image
            src="/brand/eos-sidebar-art.webp"
            alt=""
            fill
            sizes="248px"
            className="object-cover object-[30%_100%] opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_55%,rgba(10,10,11,0.7))]" />
        </div>
        <Link
          href="/"
          aria-label="EoS home"
          className="block px-5 pt-6 pb-7 transition-opacity hover:opacity-90"
        >
          <EosWordmark className="h-auto w-full" />
        </Link>

        <div className="eos-scrollbar flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 pb-6">
          <AppNav />

          <section aria-labelledby="sidebar-watchlist" className="min-h-0">
            <div className="mb-2 flex items-center justify-between px-3.5">
              <h2 id="sidebar-watchlist" className="eos-label">
                Watchlist
              </h2>
              <Link href="/watchlist" className="eos-label transition-colors hover:text-bone">
                All
              </Link>
            </div>
            <WatchlistList />
          </section>
        </div>

        <div className="px-6 py-6">
          <p className="font-mono text-[0.5625rem] leading-[1.9] tracking-[0.34em] text-bone/80 uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
            Observe
            <br />
            Analyze
            <br />
            Understand
            <br />
            The chain
          </p>
          <span aria-hidden="true" className="mt-3 block h-px w-10 bg-ember/70" />
        </div>
      </div>
    </aside>
  )
}
