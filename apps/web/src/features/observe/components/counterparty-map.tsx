"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

import { Address } from "@/components/web3/address"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { explorerUrls } from "@/lib/chain/explorers"
import { truncateAddress } from "@/lib/format/address"

import type { ActivityItem } from "../schemas/observation"

type FlowFilter = "all" | "out" | "in" | "contracts"

const filters: { id: FlowFilter; label: string }[] = [
  { id: "all", label: "All flows" },
  { id: "out", label: "Outgoing" },
  { id: "in", label: "Incoming" },
  { id: "contracts", label: "Contracts" },
]

/** Relationship view is derived only from the explorer's returned transaction sample. */
export function CounterpartyMap({ target, items }: { target: `0x${string}`; items: ActivityItem[] }) {
  const [filter, setFilter] = useState<FlowFilter>("all")
  const [selected, setSelected] = useState<string | null>(null)
  const counterparties = useMemo(() => {
    const matching = items.filter((item) => {
      if (filter === "out" || filter === "in") return item.direction === filter
      if (filter === "contracts") return item.counterpartyIsContract
      return true
    })
    const grouped = new Map<string, { count: number; incoming: number; outgoing: number; contract: boolean; valueWei: bigint }>()
    for (const item of matching) {
      if (!item.counterparty || item.counterparty.toLowerCase() === target.toLowerCase()) continue
      const key = item.counterparty.toLowerCase()
      const current = grouped.get(key) ?? { count: 0, incoming: 0, outgoing: 0, contract: false, valueWei: 0n }
      current.count += 1
      if (item.direction === "in") current.incoming += 1
      if (item.direction === "out") current.outgoing += 1
      current.contract ||= item.counterpartyIsContract
      current.valueWei += BigInt(item.valueWei)
      grouped.set(key, current)
    }
    return [...grouped.entries()]
      .map(([address, facts], index) => ({ address: address as `0x${string}`, ...facts, angle: -Math.PI / 2 + (index * Math.PI * 2) / grouped.size }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map((node, index, nodes) => ({ ...node, angle: -Math.PI / 2 + (index * Math.PI * 2) / nodes.length }))
  }, [filter, items, target])

  const active = counterparties.find((node) => node.address === selected) ?? counterparties[0] ?? null
  const flowCount = items.filter((item) => filter === "all" || (filter === "contracts" ? item.counterpartyIsContract : item.direction === filter)).length

  return (
    <section aria-labelledby="counterparty-map-title" className="counterparty-panel overflow-hidden rounded-[14px] border border-iron bg-obsidian/95">
      <header className="flex flex-col gap-4 border-b border-iron px-4 py-4 md:flex-row md:items-center md:justify-between md:px-5">
        <div>
          <h2 id="counterparty-map-title" className="font-mono text-xs tracking-[0.22em] text-bone uppercase">Counterparty field</h2>
          <p className="mt-1 text-xs text-bone-muted">Connections from the {items.length}-transaction explorer sample.</p>
        </div>
        <div className="flex flex-wrap gap-1.5" aria-label="Filter transaction flow">
          {filters.map((item) => (
            <Button key={item.id} type="button" size="sm" variant={filter === item.id ? "ember" : "ghost"} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setSelected(null) }}>
              {item.label}
            </Button>
          ))}
        </div>
      </header>

      {counterparties.length === 0 ? (
        <div className="p-6 md:p-8">
          <p className="font-mono text-xs tracking-[0.16em] text-bone uppercase">No counterparties in this sample.</p>
          <p className="mt-2 text-sm text-bone-muted">Try another flow filter, or inspect the full transaction table below.</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_250px]">
          <div className="counterparty-map-stage relative min-h-[330px] overflow-hidden border-b border-iron/70 lg:min-h-[390px] lg:border-r lg:border-b-0" data-flow={filter}>
            <div className="counterparty-map-grid" aria-hidden="true" />
            <svg className="counterparty-map-edges" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              {counterparties.map((node) => {
                const x = 500 + Math.cos(node.angle) * 355
                const y = 300 + Math.sin(node.angle) * 215
                const isSelected = active?.address === node.address
                return <path key={node.address} d={`M 500 300 Q ${(500 + x) / 2 + (y - 300) * 0.14} ${(300 + y) / 2 - (x - 500) * 0.08} ${x} ${y}`} className={isSelected ? "counterparty-edge is-selected" : "counterparty-edge"} strokeWidth={Math.min(4, 1 + Math.log2(node.count))} />
              })}
            </svg>
            <span className="counterparty-center" aria-label={`Observed target ${truncateAddress(target)}`}>
              <span className="counterparty-center__eye" aria-hidden="true">EoS</span>
              <span className="counterparty-center__address">{truncateAddress(target)}</span>
            </span>
            {counterparties.map((node) => {
              const x = 50 + Math.cos(node.angle) * 35.5
              const y = 50 + Math.sin(node.angle) * 35.8
              const isSelected = active?.address === node.address
              return (
                <button key={node.address} type="button" className="counterparty-node" data-selected={isSelected} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setSelected(node.address)} aria-pressed={isSelected} aria-label={`${truncateAddress(node.address)}, ${node.count} transactions${node.contract ? ", contract" : ""}`}>
                  <span className="counterparty-node__core">{node.contract ? "C" : "◈"}</span>
                  <span className="counterparty-node__label">{truncateAddress(node.address, 4)}</span>
                  <span className="counterparty-node__count">{node.count} tx</span>
                </button>
              )
            })}
            <span className="counterparty-map-legend"><i aria-hidden="true" /> {flowCount} sampled transactions</span>
          </div>

          <aside className="flex flex-col justify-between gap-5 p-4 md:p-5" aria-live="polite">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="eos-label">Focused address</p>
                {active?.contract ? <Badge tone="ember">Contract</Badge> : <Badge tone="neutral">Wallet</Badge>}
              </div>
              {active ? <div className="mt-3"><Address value={active.address} /></div> : null}
              <p className="mt-5 text-sm leading-relaxed text-bone-muted">
                {active ? `${active.count} sampled interaction${active.count === 1 ? "" : "s"}; ${active.incoming} incoming and ${active.outgoing} outgoing.` : "Select a node to inspect its connection."}
              </p>
              <dl className="mt-5 space-y-3 border-t border-iron pt-4">
                <div className="flex justify-between gap-3 text-sm"><dt className="text-bone-muted">Flow sample</dt><dd className="font-mono text-bone">{flowCount} tx</dd></div>
                <div className="flex justify-between gap-3 text-sm"><dt className="text-bone-muted">Nodes shown</dt><dd className="font-mono text-bone">{counterparties.length} / 8</dd></div>
              </dl>
            </div>
            {active ? (
              <div className="flex flex-col gap-2">
                <Button asChild variant="outline" size="sm"><Link href={`/observe/${active.address}`}>Observe address</Link></Button>
                <Button asChild variant="ghost" size="sm"><a href={explorerUrls.address(active.address)} target="_blank" rel="noopener noreferrer">Open in explorer <span className="sr-only">({truncateAddress(active.address)})</span></a></Button>
              </div>
            ) : null}
          </aside>
        </div>
      )}
    </section>
  )
}
