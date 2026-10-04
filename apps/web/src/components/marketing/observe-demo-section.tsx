import { Suspense } from "react"

import { EosMark } from "@/components/brand/eos-mark"
import { ExampleTargets } from "@/features/observe/components/example-targets"
import { ObserveForm } from "@/features/observe/components/observe-form"
import { NetworkPulse, NetworkPulseSkeleton } from "@/features/network/network-pulse"

import { SectionHeading, SectionShell } from "./section-heading"

/** Section 03 — the product proves it is real. No fixture data: results come from the chain. */
export function ObserveDemoSection() {
  return (
    <SectionShell labelledBy="observe-title">
      <SectionHeading
        id="observe-title"
        index="03"
        eyebrow="Live observe"
        title="Give the Eye a target."
        description="Paste any Robinhood Chain testnet wallet or contract. EoS reads its state from the RPC, pulls indexed activity from the explorer and returns a structured observation."
      />

      <div
        data-reveal="panel"
        className="mt-14 overflow-hidden rounded-[16px] border border-iron bg-obsidian shadow-[0_40px_120px_-40px_rgba(255,77,31,0.18)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-iron bg-ash/60 px-4 py-3 md:px-6">
          <div className="flex items-center gap-2.5">
            <EosMark className="size-5" title="" />
            <span className="font-mono text-xs tracking-[0.2em] text-bone-muted uppercase">
              eos / observe
            </span>
          </div>
          <span className="eos-label hidden items-center gap-2 sm:flex">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" /> Robinhood testnet
          </span>
        </div>
        <div className="space-y-8 p-5 md:p-10">
          <ObserveForm />
          <ExampleTargets />
          <div className="border-t border-iron pt-8">
            <p className="eos-label mb-3 text-bone">Network pulse</p>
            <Suspense fallback={<NetworkPulseSkeleton />}>
              <NetworkPulse />
            </Suspense>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
