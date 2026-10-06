import type { Metadata } from "next"
import { connection } from "next/server"

import { Badge } from "@/components/ui/badge"
import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Address } from "@/components/web3/address"
import { robinhoodTestnet } from "@/lib/chain/chains"
import { eosRegistry } from "@/lib/contracts/eos-registry"
import { formatCount } from "@/lib/format/units"
import { formatUtc } from "@/lib/format/time"
import { readNetworkSnapshot } from "@/server/network/network-stats"

export const metadata: Metadata = {
  title: "Status",
  description: "Live health of the services EoS depends on.",
}

export default async function StatusPage() {
  await connection()
  const snapshot = await readNetworkSnapshot()
  const { rpc, explorer } = snapshot
  const overall = !rpc.ok ? "Unavailable" : !explorer.ok ? "Degraded" : "Operational"

  return (
    <div className="space-y-8">
      <header>
        <p className="eos-label text-ember">Status</p>
        <h1 className="eos-display mt-3 text-h3 text-bone">What the Eye depends on.</h1>
        <p className="mt-3 text-sm text-bone-muted">
          Checked {formatUtc(snapshot.fetchedAt)}. Reload to re-check.
        </p>
      </header>

      <section className="status-topology relative overflow-hidden rounded-[16px] border border-iron bg-obsidian p-5 md:p-8" aria-labelledby="topology-title">
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="eos-label text-ember">Dependency field</p>
            <h2 id="topology-title" className="eos-display mt-2 text-2xl text-bone">Service topology</h2>
            <p className="mt-2 max-w-xl text-sm text-bone-muted">Live reads flow through the RPC and explorer index. The registry is used only when a user chooses to record an observation.</p>
          </div>
          <Badge tone={overall === "Operational" ? "ok" : overall === "Degraded" ? "warn" : "danger"}>{overall}</Badge>
        </div>

        <div className="status-topology__field" role="img" aria-label={`RPC ${rpc.ok ? "operational" : "unavailable"}; explorer ${explorer.ok ? "operational" : "degraded"}; EoS registry ${eosRegistry.address ? "deployed" : "not deployed"}`}>
          <svg className="status-topology__paths" viewBox="0 0 900 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M450 110 C330 110 260 54 145 54" />
            <path d="M450 110 C570 110 640 54 755 54" />
            <path d="M450 110 C450 160 450 170 450 196" />
          </svg>
          <div className="status-topology__node status-topology__node--rpc" data-state={rpc.ok ? "ok" : "down"}>
            <span className="status-topology__dot" />
            <span className="eos-label">Robinhood RPC</span>
            <strong>{rpc.ok ? `${rpc.latencyMs} ms` : "Unavailable"}</strong>
            <span className="text-xs text-bone-muted">Chain {robinhoodTestnet.id}</span>
          </div>
          <div className="status-topology__core">
            <span className="eos-label text-ember">EoS</span>
            <span className="status-topology__core-eye" aria-hidden="true">◎</span>
            <span className="font-mono text-[0.6rem] tracking-[0.14em] text-bone-muted uppercase">Observe</span>
          </div>
          <div className="status-topology__node status-topology__node--explorer" data-state={explorer.ok ? "ok" : "warn"}>
            <span className="status-topology__dot" />
            <span className="eos-label">Explorer index</span>
            <strong>{explorer.ok ? "Operational" : "Degraded"}</strong>
            <span className="text-xs text-bone-muted">Indexed activity</span>
          </div>
          <div className="status-topology__node status-topology__node--registry" data-state={eosRegistry.address ? "ok" : "idle"}>
            <span className="status-topology__dot" />
            <span className="eos-label">EoS Registry</span>
            <strong>{eosRegistry.address ? "Deployed" : "Not deployed"}</strong>
            <span className="text-xs text-bone-muted">Optional on-chain record</span>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Panel>
          <PanelHeader>
            <PanelTitle>RPC</PanelTitle>
            <Badge tone={rpc.ok ? "ok" : "danger"}>{rpc.ok ? "Operational" : "Unavailable"}</Badge>
          </PanelHeader>
          <dl className="space-y-2 text-sm">
            <Row label="Host">{rpc.host}</Row>
            <Row label="Chain ID">{robinhoodTestnet.id}</Row>
            {rpc.ok ? (
              <>
                <Row label="Latest block">{formatCount(rpc.blockNumber)}</Row>
                <Row label="Latency">{rpc.latencyMs} ms</Row>
                <Row label="Gas price">{rpc.gasPriceGwei} gwei</Row>
              </>
            ) : (
              <Row label="Error">{rpc.error}</Row>
            )}
          </dl>
        </Panel>

        <Panel>
          <PanelHeader>
            <PanelTitle>Explorer API</PanelTitle>
            <Badge tone={explorer.ok ? "ok" : "warn"}>
              {explorer.ok ? "Operational" : "Degraded"}
            </Badge>
          </PanelHeader>
          <dl className="space-y-2 text-sm">
            {explorer.ok ? (
              <>
                <Row label="Total txs">
                  {explorer.totalTransactions ? formatCount(explorer.totalTransactions) : "—"}
                </Row>
                <Row label="Txs today">
                  {explorer.transactionsToday ? formatCount(explorer.transactionsToday) : "—"}
                </Row>
                <Row label="Avg block time">
                  {explorer.averageBlockTimeMs !== null ? `${explorer.averageBlockTimeMs} ms` : "—"}
                </Row>
              </>
            ) : (
              <Row label="Error">{explorer.error}</Row>
            )}
          </dl>
          <p className="mt-3 text-xs text-bone-muted">
            When degraded, observations still return RPC facts.
          </p>
        </Panel>

        <Panel>
          <PanelHeader>
            <PanelTitle>EoSRegistry</PanelTitle>
            <Badge tone={eosRegistry.address ? "ok" : "neutral"}>
              {eosRegistry.address ? "Deployed" : "Not deployed"}
            </Badge>
          </PanelHeader>
          <dl className="space-y-2 text-sm">
            <Row label="Contract">
              {eosRegistry.address ? <Address value={eosRegistry.address} /> : "—"}
            </Row>
            <Row label="Network">{robinhoodTestnet.name}</Row>
          </dl>
        </Panel>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="eos-label">{label}</dt>
      <dd className="min-w-0 truncate text-right font-mono text-bone">{children}</dd>
    </div>
  )
}
