import Link from "next/link"

import { EosWordmark } from "@/components/brand/eos-mark"
import { EyeGlyph } from "@/components/brand/eye-glyph"
import { NetworkBadge } from "@/components/web3/network-badge"
import { WalletButton } from "@/components/web3/wallet-button"

import { HeaderScrollState } from "./header-scroll-state"
import { MobileNav } from "./mobile-nav"
import { TopbarSearch } from "./topbar-search"

const TOPBAR_ID = "app-topbar"

/**
 * App shell top bar: status on the left, search and wallet on the right. Transparent at the
 * top so the dashboard banner runs underneath it; solid once the page scrolls.
 */
export function AppTopbar() {
  return (
    <header
      id={TOPBAR_ID}
      className="sticky top-0 z-30 border-b border-transparent transition-[background-color,border-color] duration-300 data-scrolled:border-iron/70 data-scrolled:bg-void/94"
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ember px-3 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="flex h-16 items-center gap-3 px-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3 lg:hidden">
          <MobileNav className="lg:hidden" />
          <Link href="/" aria-label="EoS home">
            <EosWordmark />
          </Link>
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          <NetworkBadge />
          <EyeGlyph showLabel />
        </div>
        <div className="ml-auto flex items-center gap-2.5">
          <TopbarSearch className="hidden w-[min(340px,32vw)] md:block" />
          <WalletButton />
        </div>
      </div>
      <HeaderScrollState targetId={TOPBAR_ID} />
    </header>
  )
}
