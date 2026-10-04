import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { launchConfig } from "@/features/launch/launch-config"
import { eosRegistry } from "@/lib/contracts/eos-registry"
import { explorerUrls } from "@/lib/chain/explorers"

import { SectionHeading, SectionShell } from "./section-heading"

type Proof = {
  title: string
  body: string
  href?: string
  internal?: boolean
  ready: boolean
  pendingLabel?: string
}

/** Section 07 — Proof of Build. Makes judging easy; pending items say so plainly. */
export function ProofSection() {
  const { links, tokenAddress, curveUrl, hasProjectUrl } = launchConfig
  const proofs: Proof[] = [
    {
      title: "Live MVP",
      body: "Observe any Robinhood testnet address with real chain data.",
      href: "/observe",
      internal: true,
      ready: true,
    },
    {
      title: "Robinhood testnet",
      body: eosRegistry.address
        ? "EoSRegistry deployed and recording observations."
        : "Reads live from chain 46630 RPC and explorer.",
      href: eosRegistry.address ? explorerUrls.address(eosRegistry.address) : explorerUrls.home,
      ready: true,
    },
    {
      title: "Public repository",
      body: "Source, contracts and tests.",
      href: links.github,
      ready: Boolean(links.github),
      pendingLabel: "Publishing",
    },
    {
      title: "vibe/vibe launch",
      body: tokenAddress
        ? "EoS token live on Robinhood testnet."
        : "Bonding curve launch on vibe/vibe testnet.",
      href: hasProjectUrl ? curveUrl : undefined,
      ready: Boolean(tokenAddress && hasProjectUrl),
      pendingLabel: "Upcoming",
    },
    {
      title: "X / social",
      body: "Public build log and launch updates.",
      href: links.x,
      ready: Boolean(links.x),
      pendingLabel: "Soon",
    },
  ]

  return (
    <SectionShell labelledBy="proof-title">
      <SectionHeading
        id="proof-title"
        index="07"
        eyebrow="Proof of build"
        title="Nothing here is a mock-up."
      />
      <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {proofs.map((proof) => {
          const content = (
            <>
              <div className="flex items-center justify-between gap-2">
                <Badge tone={proof.ready ? "ok" : "neutral"}>
                  {proof.ready ? "Live" : (proof.pendingLabel ?? "Pending")}
                </Badge>
                {proof.href ? (
                  <ArrowUpRightIcon className="size-4 text-bone-muted" aria-hidden="true" />
                ) : null}
              </div>
              <h3 className="mt-8 font-mono text-sm tracking-[0.2em] text-bone uppercase">
                {proof.title}
              </h3>
              <p className="mt-2 text-sm text-bone-muted">{proof.body}</p>
            </>
          )
          const cls =
            "flex h-full flex-col rounded-[14px] border border-iron bg-obsidian p-5 transition-colors"
          return (
            <li key={proof.title} data-reveal="panel">
              {proof.href ? (
                proof.internal ? (
                  <Link href={proof.href} className={`${cls} hover:border-smoke hover:bg-ash`}>
                    {content}
                  </Link>
                ) : (
                  <a
                    href={proof.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cls} hover:border-smoke hover:bg-ash`}
                  >
                    {content}
                  </a>
                )
              ) : (
                <div className={`${cls} opacity-80`}>{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
