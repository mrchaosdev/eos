import { getAddress, isAddress } from "viem"

import type {
  ActivityItem,
  Observation,
  TokenHolding,
} from "@/features/observe/schemas/observation"

import type {
  ExplorerAddress,
  ExplorerTokenBalances,
  ExplorerTransaction,
} from "./explorer-schemas"

const toAddress = (value: string | null | undefined): `0x${string}` | null =>
  value && isAddress(value, { strict: false }) ? getAddress(value) : null

export function normalizeExplorerAddress(
  raw: ExplorerAddress | null,
): Omit<Observation["explorer"], "status"> {
  const holders = raw?.token?.holders_count ?? raw?.token?.holders ?? null
  return {
    name: raw?.name ?? null,
    isVerified: raw?.is_verified ?? null,
    isScam: raw?.is_scam ?? null,
    proxyType: raw?.proxy_type ?? null,
    creatorAddress: toAddress(raw?.creator_address_hash),
    creationTxHash: (raw?.creation_transaction_hash as `0x${string}` | null | undefined) ?? null,
    token: raw?.token
      ? {
          name: raw.token.name ?? null,
          symbol: raw.token.symbol ?? null,
          type: raw.token.type ?? "unknown",
          holders,
        }
      : null,
  }
}

export function normalizeTransactions(
  target: `0x${string}`,
  items: ExplorerTransaction[],
): ActivityItem[] {
  const self = target.toLowerCase()
  return items.flatMap<ActivityItem>((tx) => {
    const from = toAddress(tx.from.hash)
    if (!from) return []
    const to = toAddress(tx.to?.hash)
    const isOut = from.toLowerCase() === self
    const isIn = to?.toLowerCase() === self
    const direction = isOut && isIn ? "self" : isOut ? "out" : "in"
    const counterpartyRef = direction === "out" ? tx.to : direction === "in" ? tx.from : null
    return [
      {
        hash: tx.hash as `0x${string}`,
        timestamp: tx.timestamp ?? null,
        blockNumber: tx.block_number ?? null,
        direction,
        from,
        to,
        counterparty: toAddress(counterpartyRef?.hash),
        counterpartyName: counterpartyRef?.name ?? null,
        counterpartyIsContract: counterpartyRef?.is_contract ?? false,
        valueWei: tx.value && /^\d+$/.test(tx.value) ? tx.value : "0",
        method: tx.method ?? null,
        status: tx.status === "ok" ? "success" : tx.status === "error" ? "failed" : "pending",
        createdContract: toAddress(tx.created_contract?.hash),
      },
    ]
  })
}

export function summarizeActivity(items: ActivityItem[]): NonNullable<Observation["activity"]> {
  const counterparties = new Set<string>()
  const contracts = new Set<string>()
  for (const tx of items) {
    if (!tx.counterparty) continue
    counterparties.add(tx.counterparty)
    if (tx.counterpartyIsContract) contracts.add(tx.counterparty)
  }
  const times = items.flatMap((tx) => (tx.timestamp ? [tx.timestamp] : [])).sort()
  return {
    items,
    sampleSize: items.length,
    counterparties: counterparties.size,
    contractsInteracted: contracts.size,
    firstSeenInSample: times[0] ?? null,
    lastSeenInSample: times.at(-1) ?? null,
  }
}

export function normalizeTokenBalances(raw: ExplorerTokenBalances): TokenHolding[] {
  return raw.flatMap<TokenHolding>((entry) => {
    const address = toAddress(entry.token.address_hash ?? entry.token.address)
    if (!address) return []
    const decimals = entry.token.decimals ? Number.parseInt(entry.token.decimals, 10) : null
    return [
      {
        address,
        name: entry.token.name ?? null,
        symbol: entry.token.symbol ?? null,
        decimals: Number.isFinite(decimals) ? decimals : null,
        type: entry.token.type,
        balance: entry.value && /^\d+$/.test(entry.value) ? entry.value : "0",
      },
    ]
  })
}
