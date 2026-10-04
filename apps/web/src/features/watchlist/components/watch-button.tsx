"use client"

import { EyeIcon, EyeOffIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { truncateAddress } from "@/lib/format/address"

import { useWatchlist, watchlist } from "../watchlist-store"

export function WatchButton({ address, label }: { address: `0x${string}`; label?: string | null }) {
  const items = useWatchlist()
  const watching = items.some((item) => item.address.toLowerCase() === address.toLowerCase())

  return (
    <Button
      size="sm"
      variant={watching ? "outline" : "molten"}
      aria-pressed={watching}
      onClick={() => {
        if (watching) {
          watchlist.remove(address)
          toast("TARGET RELEASED", {
            description: `${truncateAddress(address)} is no longer watched.`,
          })
        } else {
          watchlist.add(address, label ?? null)
          toast.success("TARGET ADDED TO WATCHLIST", {
            description: `${truncateAddress(address)} is now kept in the Eye (stored in this browser).`,
          })
        }
      }}
    >
      {watching ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
      {watching ? "Watching" : "Watch"}
    </Button>
  )
}
