import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Panel } from "@/components/ui/panel"
import { Address } from "@/components/web3/address"
import { CurveIllustration } from "@/features/launch/components/curve-illustration"
import { launchConfig, stageCopy } from "@/features/launch/launch-config"
import { NETWORK_LABEL } from "@/lib/chain/chains"

import { SectionHeading, SectionShell } from "./section-heading"

/** Section 06 — connects the product to its vibe/vibe launch. No invented token economics. */
export function LaunchSection() {
  const { stage, tokenAddress, curveUrl, vibevibeUrl, hasProjectUrl } = launchConfig
  return (
    <SectionShell id="launch" labelledBy="launch-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="launch-title"
            index="06"
            eyebrow="vibe/vibe launch"
            title="The Eye has a market."
            description="EoS launches its token on a vibe/vibe bonding curve on Robinhood Chain testnet — the product first, the market second."
          />
          <dl className="mt-10 space-y-3 text-sm" data-reveal="fade">
            <div className="flex flex-wrap items-center gap-3">
              <dt className="eos-label w-28">Status</dt>
              <dd>
                <Badge tone={stage === "pre-launch" ? "neutral" : "ember"}>
                  {stageCopy[stage].label}
                </Badge>
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <dt className="eos-label w-28">Network</dt>
              <dd className="text-bone">{NETWORK_LABEL}</dd>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <dt className="eos-label w-28">Token</dt>
              <dd className="text-bone">
                {tokenAddress ? (
                  <Address value={tokenAddress} />
                ) : (
                  <span className="text-bone-muted">Announced at launch</span>
                )}
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row" data-reveal="fade">
            <Button asChild variant="molten" size="lg">
              <a href={curveUrl} target="_blank" rel="noopener noreferrer">
                {hasProjectUrl ? "Enter the curve" : "Open vibe/vibe"}{" "}
                <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/launch">Launch control room</Link>
            </Button>
          </div>
          {!hasProjectUrl ? (
            <p className="mt-4 text-xs text-bone-muted">
              The curve link points to{" "}
              <a
                href={vibevibeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                testnet.vibevibe.fun
              </a>{" "}
              until the EoS project page is live.
            </p>
          ) : null}
        </div>
        <Panel variant="launch" padding="lg" data-reveal="panel">
          <CurveIllustration />
        </Panel>
      </div>
    </SectionShell>
  )
}
