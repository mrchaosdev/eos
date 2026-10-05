import { getAddress, isAddress } from "viem"

import { formatNative } from "@/lib/format/units"
import type {
  ExplorerTransaction,
  ExplorerTransactionsChart,
} from "@/server/observe/explorer-schemas"

export type NetworkTxKind = "create" | "transfer" | "call"

export type NetworkTx = {
  hash: `0x${string}`
  timestamp: string | null
  kind: NetworkTxKind
  method: string | null
  from: `0x${string}`
  to: `0x${string}` | null
  toName: string | null
  valueWei: string
  status: "success" | "failed" | "pending"
}

export type DailyTransactions = {
  /** Oldest → newest, complete UTC days only (as indexed by the explorer). */
  days: { date: string; count: number }[]
  /** Change of the newest day against the one before, in percent; null when not computable. */
  changePct: number | null
}

const toAddress = (value: string | null | undefined): `0x${string}` | null =>
  value && isAddress(value, { strict: false }) ? getAddress(value) : null

/**
 * ArbOS (Robinhood Chain is an Arbitrum Orbit chain) posts one internal `startBlock`
 * transaction per block from this address. It is protocol bookkeeping, not user activity.
 */
export const ARBOS_SYSTEM_ADDRESS = "0x00000000000000000000000000000000000A4B05"

/**
 * Network-wide latest transactions → a flat, display-ready shape. Unparseable rows and
 * ArbOS system transactions are dropped.
 */
export function normalizeNetworkTransactions(items: ExplorerTransaction[]): NetworkTx[] {
  return items.flatMap<NetworkTx>((tx) => {
    const from = toAddress(tx.from.hash)
    if (!from || !/^0x[0-9a-fA-F]{64}$/.test(tx.hash)) return []
    if (from === ARBOS_SYSTEM_ADDRESS) return []
    const valueWei = tx.value && /^\d+$/.test(tx.value) ? tx.value : "0"
    const kind: NetworkTxKind = tx.created_contract?.hash
      ? "create"
      : !tx.to?.is_contract && valueWei !== "0"
        ? "transfer"
        : "call"
    return [
      {
        hash: tx.hash as `0x${string}`,
        timestamp: tx.timestamp ?? null,
        kind,
        method: tx.method ?? null,
        from,
        to: toAddress(tx.to?.hash),
        toName: tx.to?.name ?? null,
        valueWei,
        status: tx.status === "ok" ? "success" : tx.status === "error" ? "failed" : "pending",
      },
    ]
  })
}

export type NetworkSignalKind =
  | "large-transfer"
  | "value-transfer"
  | "contract-created"
  | "failed"
  | "repeated-sender"
  | "hot-contract"

export type NetworkSignal = {
  kind: NetworkSignalKind
  title: string
  /** Plain-language evidence, e.g. "2.5 ETH" or "6 of 30 sampled transactions". */
  detail: string
  hash: `0x${string}` | null
  address: `0x${string}`
  timestamp: string | null
}

export type NetworkSignalThresholds = {
  /** At or above: "Large transfer". */
  largeTransferWei: bigint
  /** At or above (and below the large threshold): "Value transfer". */
  valueTransferMinWei: bigint
  /** Transactions from one sender within the sample. */
  repeatedInteraction: number
  /** Transactions into one contract within the sample. */
  hotContractMin: number
}

/**
 * Evidence-backed observations over the latest indexed transactions. These describe what
 * happened in the sample, never intent. Value thresholds match the per-address catalog.
 */
export function deriveNetworkSignals(
  items: NetworkTx[],
  thresholds: NetworkSignalThresholds,
): NetworkSignal[] {
  const signals: NetworkSignal[] = []
  for (const tx of items) {
    if (tx.kind === "create") {
      signals.push({
        kind: "contract-created",
        title: "Contract deployed",
        detail: "New bytecode on chain",
        hash: tx.hash,
        address: tx.from,
        timestamp: tx.timestamp,
      })
    }
    const value = BigInt(tx.valueWei)
    if (value >= thresholds.valueTransferMinWei) {
      const large = value >= thresholds.largeTransferWei
      signals.push({
        kind: large ? "large-transfer" : "value-transfer",
        title: large ? "Large transfer" : "Value transfer",
        detail: formatNative(tx.valueWei),
        hash: tx.hash,
        address: tx.from,
        timestamp: tx.timestamp,
      })
    }
    if (tx.status === "failed") {
      signals.push({
        kind: "failed",
        title: "Failed transaction",
        detail: tx.method ? `Reverted in ${tx.method}` : "Execution reverted",
        hash: tx.hash,
        address: tx.from,
        timestamp: tx.timestamp,
      })
    }
  }

  for (const [sender, txs] of groupBy(items, (tx) => tx.from)) {
    if (txs.length < thresholds.repeatedInteraction) continue
    signals.push({
      kind: "repeated-sender",
      title: "Repeated sender",
      detail: `${txs.length} of ${items.length} sampled transactions`,
      hash: null,
      address: sender,
      timestamp: txs[0]!.timestamp,
    })
  }

  for (const [contract, txs] of groupBy(items, (tx) => (tx.kind === "call" ? tx.to : null))) {
    if (txs.length < thresholds.hotContractMin) continue
    const name = txs[0]!.toName
    signals.push({
      kind: "hot-contract",
      title: name ? `Busy contract · ${name}` : "Busy contract",
      detail: `${txs.length} of ${items.length} sampled calls`,
      hash: null,
      address: contract,
      timestamp: txs[0]!.timestamp,
    })
  }

  // Newest first; undated (pending) entries last.
  return signals.sort((a, b) => (b.timestamp ?? "").localeCompare(a.timestamp ?? ""))
}

function groupBy<K>(items: NetworkTx[], key: (tx: NetworkTx) => K | null): Map<K, NetworkTx[]> {
  const groups = new Map<K, NetworkTx[]>()
  for (const tx of items) {
    const k = key(tx)
    if (k === null) continue
    groups.set(k, [...(groups.get(k) ?? []), tx])
  }
  return groups
}

export function summarizeDailyTransactions(
  chart: ExplorerTransactionsChart,
  days = 14,
): DailyTransactions {
  const series = [...chart.chart_data]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-days)
    .map((d) => ({ date: d.date, count: d.transactions_count }))
  const last = series.at(-1)
  const prev = series.at(-2)
  const changePct =
    last && prev && prev.count > 0 ? ((last.count - prev.count) / prev.count) * 100 : null
  return { days: series, changePct }
}
