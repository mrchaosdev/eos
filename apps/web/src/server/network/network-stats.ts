import "server-only"

import { publicClient, rpcHost } from "@/server/chain/public-client"
import { explorerClient } from "@/server/observe/explorer-client"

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
