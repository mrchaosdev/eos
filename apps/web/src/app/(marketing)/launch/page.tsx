import { ArrowUpRightIcon } from "lucide-react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"

import { Button } from "@/components/ui/button"
import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Skeleton } from "@/components/ui/skeleton"
import { NetworkBadge } from "@/components/web3/network-badge"
import { WalletButton } from "@/components/web3/wallet-button"
import { BrandKitPanel } from "@/features/launch/components/brand-kit-panel"
import { CurveIllustration } from "@/features/launch/components/curve-illustration"
import { LaunchChecklist } from "@/features/launch/components/launch-checklist"
import { TokenIdentityPanel } from "@/features/launch/components/token-identity-panel"
import { launchConfig } from "@/features/launch/launch-config"
import { networkResources } from "@/lib/chain/chains"

export const metadata: Metadata = {
  title: "Launch",
  description:
    "EoS launch control room: token identity, vibe/vibe bonding curve link and launch checklist.",
}

export default async function LaunchPage() {
  await connection()
  const { links, curveUrl, vibevibeUrl, hasProjectUrl } = launchConfig

  const publicLinks = [
    { label: "vibe/vibe testnet", href: vibevibeUrl },
    ...(hasProjectUrl ? [{ label: "EoS on vibe/vibe", href: curveUrl }] : []),
    ...(links.github ? [{ label: "GitHub repository", href: links.github }] : []),
    ...(links.x ? [{ label: "X / social", href: links.x }] : []),
    ...(links.showcase ? [{ label: "Project showcase post", href: links.showcase }] : []),
    { label: "Robinhood testnet faucet", href: networkResources.faucet },
    { label: "Add Robinhood testnet to wallet", href: networkResources.addChain },
  ]

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-[calc(var(--header-height)+3rem)] pb-24 md:px-8">
      <header className="max-w-3xl">
        <p className="eos-label text-ember">Launch control room</p>
        <h1 className="eos-display mt-4 text-h1 text-bone">The Eye has a market.</h1>
        <p className="mt-5 text-lg text-bone-muted">{launchConfig.pitch}</p>
      </header>

      <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Suspense fallback={<Skeleton className="h-80 w-full rounded-[14px]" />}>
            <TokenIdentityPanel />
          </Suspense>

          <Panel aria-labelledby="curve-title">
            <PanelHeader>
              <PanelTitle id="curve-title">Bonding curve</PanelTitle>
            </PanelHeader>
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <CurveIllustration />
              <div className="space-y-4 text-sm text-bone-muted">
                <p>
                  vibe/vibe is the launch venue; EoS does not re-implement the curve. Buying and
                  selling happen on vibe/vibe, where your wallet shows exactly what you sign.
                </p>
                <Button asChild variant="molten">
                  <a href={curveUrl} target="_blank" rel="noopener noreferrer">
                    {hasProjectUrl ? "Enter the curve" : "Open vibe/vibe testnet"}{" "}
                    <ArrowUpRightIcon aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </Panel>

          <BrandKitPanel />
        </div>

        <div className="space-y-5">
          <Panel aria-labelledby="wallet-title">
            <PanelHeader>
              <PanelTitle id="wallet-title">Wallet & network</PanelTitle>
              <NetworkBadge />
            </PanelHeader>
            <p className="mb-4 text-sm text-bone-muted">
              vibe/vibe runs on Robinhood Chain testnet. Fund your wallet from the faucet before
              entering the curve.
            </p>
            <WalletButton />
          </Panel>

          <Panel aria-labelledby="checklist-title">
            <PanelHeader>
              <PanelTitle id="checklist-title">Launch checklist</PanelTitle>
            </PanelHeader>
            <LaunchChecklist />
          </Panel>

          <Panel aria-labelledby="links-title">
            <PanelHeader>
              <PanelTitle id="links-title">Public links</PanelTitle>
            </PanelHeader>
            <ul className="space-y-1">
              {publicLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md px-2 py-2 text-sm text-bone-muted transition-colors hover:bg-ash hover:text-bone"
                  >
                    {link.label}
                    <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  )
}
