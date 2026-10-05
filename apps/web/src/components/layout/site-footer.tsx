import Link from "next/link"

import { EosWordmark } from "@/components/brand/eos-mark"
import { launchConfig } from "@/features/launch/launch-config"
import { networkResources } from "@/lib/chain/chains"
import { explorerUrls } from "@/lib/chain/explorers"

export function SiteFooter() {
  const { links, vibevibeUrl } = launchConfig
  const external = [
    { href: vibevibeUrl, label: "vibe/vibe testnet" },
    { href: explorerUrls.home, label: "Explorer" },
    { href: networkResources.faucet, label: "Faucet" },
    ...(links.github ? [{ href: links.github, label: "GitHub" }] : []),
    ...(links.x ? [{ href: links.x, label: "X" }] : []),
  ]

  return (
    <footer className="border-t border-iron bg-void">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <EosWordmark className="h-14" />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            { href: "/observe", label: "Observe" },
            { href: "/launch", label: "Launch" },
            { href: "/about", label: "About" },
            { href: "/status", label: "Status" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="eos-label transition-colors hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
          {external.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="eos-label transition-colors hover:text-bone"
            >
              {item.label} ↗
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto max-w-[1440px] px-4 pb-8 text-xs text-bone-muted/70 md:px-8">
        Testnet only · Robinhood Chain testnet (46630) · No real funds. EoS is an original work; it
        is not affiliated with Robinhood, vibe/vibe or any film or book property.
      </p>
    </footer>
  )
}
