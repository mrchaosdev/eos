"use client"

import { ArrowUpRightIcon, Loader2Icon, WalletIcon } from "lucide-react"
import { toast } from "sonner"
import { useConnect, useConnectors, type Connector } from "wagmi"

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { networkResources, supportedChainId } from "@/lib/chain/chains"
import { errorCopy } from "@/lib/errors/app-error"
import { classifyWalletError } from "@/lib/errors/wallet-error"

/**
 * “ENTER THE WATCH”. Branding frames the dialog; wallet names and safety copy stay plain
 * (DESIGN_SYSTEM §21).
 */
export function ConnectDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const connectors = useConnectors()
  const connect = useConnect({
    mutation: {
      onSuccess: () => {
        onOpenChange(false)
        toast.success("WALLET CONNECTED", { description: "The Eye now knows your public address." })
      },
      onError: (error) => {
        const { code, detail } = classifyWalletError(error)
        toast.error(code === "WALLET_REJECTED" ? "CONNECTION DECLINED" : "CONNECTION FAILED", {
          description: code === "WALLET_REJECTED" ? errorCopy.WALLET_REJECTED.description : detail,
        })
      },
    },
  })

  // EIP-6963 wallets announce themselves; keep the generic injected fallback only if alone.
  const announced = connectors.filter((c) => c.id !== "injected")
  const visible: readonly Connector[] =
    announced.length > 0 ? announced : connectors.filter(hasInjectedProvider)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <p className="eos-label mb-3 text-ember">Robinhood Chain Testnet</p>
        <DialogTitle>ENTER THE WATCH</DialogTitle>
        <DialogDescription>
          Connecting shares your public address with this site. EoS never asks for your seed phrase
          or private key, and nothing is signed until you approve a specific action.
        </DialogDescription>

        <ul className="mt-6 space-y-2" aria-label="Available wallets">
          {visible.map((connector) => {
            const pending = connect.isPending && connect.variables?.connector === connector
            return (
              <li key={connector.uid}>
                <button
                  type="button"
                  disabled={connect.isPending}
                  onClick={() => connect.mutate({ connector, chainId: supportedChainId })}
                  className="flex w-full items-center gap-3 rounded-md border border-iron bg-ash px-4 py-3 text-left text-sm text-bone transition-colors hover:border-smoke hover:bg-iron disabled:opacity-60"
                >
                  {connector.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- wallet-provided data: URI icon
                    <img src={connector.icon} alt="" className="size-6 rounded-sm" />
                  ) : (
                    <WalletIcon className="size-5 text-bone-muted" aria-hidden="true" />
                  )}
                  <span className="flex-1">
                    {connector.id === "injected" ? "Browser wallet" : connector.name}
                  </span>
                  {pending ? (
                    <span className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] text-bone-muted uppercase">
                      <Loader2Icon className="size-3.5 animate-spin" aria-hidden="true" /> Approve
                      in wallet
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-md border border-iron bg-ash p-4 text-sm text-bone-muted">
            <p className="font-medium text-bone">No browser wallet detected.</p>
            <p className="mt-1">
              Install an EVM wallet extension (MetaMask, Rabby, Coinbase Wallet…), then add
              Robinhood Chain testnet.
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-iron pt-4">
          <ResourceLink href={networkResources.addChain}>Add Robinhood testnet</ResourceLink>
          <ResourceLink href={networkResources.faucet}>Get testnet ETH</ResourceLink>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function hasInjectedProvider() {
  return typeof window !== "undefined" && "ethereum" in window
}

function ResourceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-mono text-[0.6875rem] tracking-[0.14em] text-bone-muted uppercase hover:text-bone"
    >
      {children}
      <ArrowUpRightIcon className="size-3" aria-hidden="true" />
    </a>
  )
}
