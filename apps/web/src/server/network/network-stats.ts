import "server-only"

import { signalThresholds } from "@/features/observe/signals/catalog"
import { publicClient, rpcHost } from "@/server/chain/public-client"
import { explorerClient } from "@/server/observe/explorer-client"

import {
  deriveNetworkSignals,
  normalizeNetworkTransactions,
  summarizeDailyTransactions,
  type DailyTransactions,
  type NetworkSignal,
  type NetworkSignalThresholds,
  type NetworkTx,
} from "./normalize-network"

export type NetworkSnapshot = {
  rpc:
    | { ok: true; host: string; blockNumber: string; latencyMs: number; gasPriceGwei: string }
    | { ok: false; host: string; error: string }
  explorer:
    | {
        ok: true
        totalTransactions: string | null
        transactionsToday: string | null
        totalAddresses: string | null
        averageBlockTimeMs: number | null
      }
    | { ok: false; error: string }
  fetchedAt: string
}

/** One honest snapshot of network health. Every field is real or explicitly unavailable. */
export async function readNetworkSnapshot(): Promise<NetworkSnapshot> {
  const [rpc, explorer] = await Promise.all([readRpc(), readExplorer()])
  return { rpc, explorer, fetchedAt: new Date().toISOString() }
}

/** Value thresholds come from the per-address catalog; counts are sized for a ~30 tx sample. */
const networkThresholds: NetworkSignalThresholds = {
  largeTransferWei: signalThresholds.largeTransferWei,
  valueTransferMinWei: signalThresholds.relativeTransferMinWei,
  repeatedInteraction: signalThresholds.repeatedInteraction,
  hotContractMin: 3,
}

export type NetworkActivity =
  | { ok: true; items: NetworkTx[]; signals: NetworkSignal[]; fetchedAt: string }
  | { ok: false; error: string; fetchedAt: string }

/**
 * The latest page of user transactions across Robinhood Chain testnet, plus the
 * evidence-backed signals they contain. The explorer fetch is cached for 15s and shared
 * by every caller in a render.
 */
export async function readNetworkActivity(): Promise<NetworkActivity> {
  const fetchedAt = new Date().toISOString()
  try {
    const page = await explorerClient.latestTransactions()
    const items = normalizeNetworkTransactions(page.items)
    return { ok: true, items, signals: deriveNetworkSignals(items, networkThresholds), fetchedAt }
  } catch (error) {
    return { ok: false, error: errorMessage(error, "Explorer error"), fetchedAt }
  }
}

export type FeaturedContract = {
  address: `0x${string}`
  label: string
  name: string | null
  verified: boolean
  language: string | null
  compilerVersion: string | null
  optimization: string | null
  evmVersion: string | null
  license: string | null
  verifiedAt: string | null
  filePath: string | null
  sourceCode: string | null
  proxyType: string | null
}

/** Verified source of a well-known testnet contract, for the dashboard's contract panel. */
export async function readFeaturedContract(
  address: `0x${string}`,
  label: string,
): Promise<FeaturedContract | null> {
  try {
    const c = await explorerClient.smartContract(address)
    return {
      address,
      label,
      name: c.name ?? null,
      verified: Boolean(c.is_verified),
      language: c.language ?? null,
      compilerVersion: c.compiler_version ?? null,
      optimization:
        c.optimization_enabled === true
          ? `Enabled · ${c.optimization_runs ?? "?"} runs`
          : c.optimization_enabled === false
            ? "Disabled"
            : null,
      evmVersion: c.evm_version ?? null,
      license: c.license_type ?? null,
      verifiedAt: c.verified_at ?? null,
      filePath: c.file_path ?? null,
      sourceCode: c.source_code ?? null,
      proxyType: c.proxy_type ?? null,
    }
  } catch {
    return null
  }
}

/** Daily transaction counts for the activity chart; null when the explorer has no chart. */
export async function readDailyTransactions(): Promise<DailyTransactions | null> {
  try {
    return summarizeDailyTransactions(await explorerClient.transactionsChart())
  } catch {
    return null
  }
}

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message.split("\n")[0]! : fallback

async function readRpc(): Promise<NetworkSnapshot["rpc"]> {
  const started = performance.now()
  try {
    const [blockNumber, gasPrice] = await Promise.all([
      publicClient.getBlockNumber(),
      publicClient.getGasPrice(),
    ])
    return {
      ok: true,
      host: rpcHost,
      blockNumber: blockNumber.toString(),
      latencyMs: Math.round(performance.now() - started),
      gasPriceGwei: (Number(gasPrice) / 1e9).toFixed(3),
    }
  } catch (error) {
    return {
      ok: false,
      host: rpcHost,
      error: error instanceof Error ? error.message.split("\n")[0]! : "RPC error",
    }
  }
}

async function readExplorer(): Promise<NetworkSnapshot["explorer"]> {
  try {
    const stats = await explorerClient.stats()
    return {
      ok: true,
      totalTransactions: stats.total_transactions ?? null,
      transactionsToday: stats.transactions_today ?? null,
      totalAddresses: stats.total_addresses ?? null,
      averageBlockTimeMs: stats.average_block_time ?? null,
    }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Explorer error" }
  }
}
