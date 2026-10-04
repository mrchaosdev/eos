"use client"

import { ArrowUpRightIcon, CopyIcon, Loader2Icon, LogOutIcon, RefreshCwIcon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { useConnection, useDisconnect, useSwitchChain } from "wagmi"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { isSupportedChainId, NETWORK_LABEL, supportedChainId } from "@/lib/chain/chains"
import { explorerUrls } from "@/lib/chain/explorers"
import { classifyWalletError } from "@/lib/errors/wallet-error"
import { truncateAddress } from "@/lib/format/address"
import { cn } from "@/lib/cn"

import { ConnectDialog } from "./connect-dialog"

/** CONNECT → (SWITCH NETWORK) → ● Robinhood Testnet 0x12A4…89F2 */
export function WalletButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const connection = useConnection()
  const disconnect = useDisconnect()
  const switchChain = useSwitchChain({
    mutation: {
      onSuccess: () =>
        toast.success("NETWORK SWITCHED", { description: `Wallet is now on ${NETWORK_LABEL}.` }),
      onError: (error) => {
        const { code, detail } = classifyWalletError(error)
        toast.error("NETWORK SWITCH FAILED", {
          description:
            code === "WALLET_REJECTED" ? "The switch was declined in your wallet." : detail,
        })
      },
    },
  })

  if (connection.status === "connecting" || connection.status === "reconnecting") {
    return (
      <Button size="sm" variant="outline" disabled className={className}>
        <Loader2Icon className="animate-spin" aria-hidden="true" />
        Connecting
      </Button>
    )
  }

  if (connection.status !== "connected") {
    return (
      <>
        <Button size="sm" variant="molten" className={className} onClick={() => setOpen(true)}>
          Connect
        </Button>
        <ConnectDialog open={open} onOpenChange={setOpen} />
      </>
    )
  }

  if (!isSupportedChainId(connection.chainId)) {
    return (
      <Button
        size="sm"
        variant="danger"
        className={className}
        disabled={switchChain.isPending}
        onClick={() => switchChain.mutate({ chainId: supportedChainId })}
      >
        {switchChain.isPending ? <Loader2Icon className="animate-spin" aria-hidden="true" /> : null}
        Switch network
      </Button>
    )
  }

  const address = connection.address
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex h-8 items-center gap-2 rounded-md border border-iron bg-obsidian px-3 font-mono text-xs text-bone transition-colors hover:border-smoke hover:bg-ash",
            className,
          )}
          aria-label={`Wallet ${address} on ${NETWORK_LABEL}`}
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-ok shadow-[0_0_8px_rgba(143,175,135,0.8)]"
          />
          <span className="hidden text-bone-muted lg:inline">{NETWORK_LABEL}</span>
          <span className="tabular-nums">{truncateAddress(address)}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p className="eos-label">Connected · {connection.connector.name}</p>
          <p className="mt-1 font-mono text-xs break-all text-bone">{address}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            void navigator.clipboard
              .writeText(address)
              .then(() =>
                toast.success("ADDRESS COPIED", { description: truncateAddress(address) }),
              )
          }}
        >
          <CopyIcon aria-hidden="true" /> Copy address
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href={`/observe/${address}`}>
            <RefreshCwIcon aria-hidden="true" /> Observe my wallet
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href={explorerUrls.address(address)} target="_blank" rel="noopener noreferrer">
            <ArrowUpRightIcon aria-hidden="true" /> View on explorer
          </a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => disconnect.mutate()}>
          <LogOutIcon aria-hidden="true" /> Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
