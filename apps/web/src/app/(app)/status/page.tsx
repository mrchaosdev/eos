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

  return (
    <div className="space-y-8">
      <header>
        <p className="eos-label text-ember">Status</p>
        <h1 className="eos-display mt-3 text-h3 text-bone">What the Eye depends on.</h1>
        <p className="mt-3 text-sm text-bone-muted">
          Checked {formatUtc(snapshot.fetchedAt)}. Reload to re-check.
        </p>
      </header>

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
