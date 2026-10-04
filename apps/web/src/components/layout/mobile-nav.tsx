"use client"

import { MenuIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { EosWordmark } from "@/components/brand/eos-mark"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NetworkBadge } from "@/components/web3/network-badge"
import { networkResources } from "@/lib/chain/chains"
import { cn } from "@/lib/cn"

import { primaryNav } from "./nav-links"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="inline-flex size-9 items-center justify-center rounded-md border border-iron text-bone md:hidden"
        aria-label="Open menu"
      >
        <MenuIcon className="size-4" />
      </DialogTrigger>
      <DialogContent side="right" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Navigation</DialogTitle>
        <EosWordmark />
        <nav className="mt-10 flex flex-col gap-1" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-3 font-mono text-sm tracking-[0.2em] uppercase transition-colors",
                pathname.startsWith(item.href)
                  ? "bg-ash text-bone"
                  : "text-bone-muted hover:text-bone",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/status"
            onClick={() => setOpen(false)}
            className="rounded-md px-3 py-3 font-mono text-sm tracking-[0.2em] text-bone-muted uppercase hover:text-bone"
          >
            Status
          </Link>
        </nav>
        <div className="mt-auto space-y-3 border-t border-iron pt-5">
          <NetworkBadge />
          <a
            href={networkResources.faucet}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-bone-muted hover:text-bone"
          >
            Robinhood testnet faucet ↗
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}
