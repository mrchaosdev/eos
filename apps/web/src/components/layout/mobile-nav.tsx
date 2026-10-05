"use client"

import { MenuIcon } from "lucide-react"
import { useState } from "react"

import { EosWordmark } from "@/components/brand/eos-mark"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NetworkBadge } from "@/components/web3/network-badge"
import { networkResources } from "@/lib/chain/chains"
import { cn } from "@/lib/cn"

import { AppNav } from "./app-nav"

export function MobileNav({ className = "md:hidden" }: { className?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-md border border-iron text-bone transition-colors hover:bg-ash",
          className,
        )}
        aria-label="Open menu"
      >
        <MenuIcon className="size-4" />
      </DialogTrigger>
      <DialogContent side="right" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Navigation</DialogTitle>
        <EosWordmark />
        <div className="mt-10">
          <AppNav onNavigate={() => setOpen(false)} />
        </div>
        <div className="mt-auto space-y-3 border-t border-iron pt-5">
          <NetworkBadge />
          <a
            href={networkResources.faucet}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-bone-muted transition-colors hover:text-bone"
          >
            Robinhood testnet faucet ↗
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}
