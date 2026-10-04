import type { Metadata } from "next"

import { Panel } from "@/components/ui/panel"
import { ExampleTargets } from "@/features/observe/components/example-targets"
import { ObserveForm } from "@/features/observe/components/observe-form"
import { ACTIVITY_SAMPLE_NOTE } from "@/features/observe/constants"

export const metadata: Metadata = {
  title: "Observe",
  description: "Observe any Robinhood Chain testnet wallet or contract.",
}

export default function ObservePage() {
  return (
    <div className="space-y-10">
      <header className="max-w-2xl">
        <p className="eos-label text-ember">Observe</p>
        <h1 className="eos-display mt-3 text-h3 text-bone">Give the Eye a target.</h1>
        <p className="mt-3 text-bone-muted">
          Any wallet or contract on Robinhood Chain testnet. Results are read live — nothing on this
          page is sample data.
        </p>
      </header>

      <Panel padding="lg" variant="signal">
        <div className="space-y-8">
          <ObserveForm autoFocus />
          <ExampleTargets />
        </div>
      </Panel>

      <section aria-labelledby="sources-title" className="grid gap-4 md:grid-cols-3">
        <h2 id="sources-title" className="sr-only">
          Data sources
        </h2>
        {[
          {
            title: "RPC",
            body: "Balance, nonce and bytecode read at a single pinned block from Robinhood Chain testnet.",
          },
          {
            title: "Explorer",
            body: `Indexed transactions, tokens and verification from Blockscout. ${ACTIVITY_SAMPLE_NOTE}`,
          },
          {
            title: "Signals",
            body: "Deterministic rules over those facts. Each signal carries the evidence that triggered it.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-[12px] border border-iron bg-obsidian p-5">
            <p className="eos-label text-bone">{item.title}</p>
            <p className="mt-2 text-sm text-bone-muted">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
