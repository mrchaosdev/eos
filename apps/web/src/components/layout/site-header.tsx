import Link from "next/link"

import { EosWordmark } from "@/components/brand/eos-mark"
import { NetworkBadge } from "@/components/web3/network-badge"
import { WalletButton } from "@/components/web3/wallet-button"
import { cn } from "@/lib/cn"

import { DesktopNav } from "./desktop-nav"
import { HeaderScrollState } from "./header-scroll-state"
import { MobileNav } from "./mobile-nav"

const HEADER_ID = "site-header"

/**
 * `overlay`: transparent over the hero, solid obsidian + hairline once scrolled.
 * `solid`: the calmer app shell.
 */
export function SiteHeader({ variant = "overlay" }: { variant?: "overlay" | "solid" }) {
  return (
    <header
      id={HEADER_ID}
      data-variant={variant}
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-(--header-height) border-b transition-[background-color,border-color] duration-300",
        // No backdrop-filter: blurring over the live WebGL Eye forces a full re-composite on
        // every frame and is the main source of scroll jank. A near-opaque fill reads the same.
        "border-transparent data-scrolled:border-iron/80 data-scrolled:bg-void/94",
        variant === "solid" && "border-iron/80 bg-void/96",
      )}
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ember px-3 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="EoS home"
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <EosWordmark />
          </Link>
          <DesktopNav />
        </div>
        <div className="flex items-center gap-2.5">
          <NetworkBadge className="hidden xl:inline-flex" />
          <WalletButton />
          <MobileNav />
        </div>
      </div>
      {variant === "overlay" ? <HeaderScrollState targetId={HEADER_ID} /> : null}
    </header>
  )
}
