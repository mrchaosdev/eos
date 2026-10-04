import "server-only"

import type { Address } from "viem"

import { canonicalReport, hashReport, REPORT_VERSION } from "@/features/observe/report"
import type { Observation } from "@/features/observe/schemas/observation"
import { analyzeSignals, maxSeverityRank } from "@/features/observe/signals/engine"
import { supportedChainId } from "@/lib/chain/chains"
import { serverEnv } from "@/lib/env/server"
import { rpcHost } from "@/server/chain/public-client"

import { readChainState } from "./chain-reader"
import { explorerClient, ExplorerNotFoundError } from "./explorer-client"
import {
  normalizeExplorerAddress,
  normalizeTokenBalances,
  normalizeTransactions,
  summarizeActivity,
} from "./normalize"

/**
 * fetch → normalize → analyze. RPC facts are mandatory (failure aborts the observation);
 * explorer data is enrichment and degrades to "unavailable" instead of failing.
 */
export async function observeTarget(address: Address): Promise<Observation> {
  const [chain, explorerAddress, explorerTxs, explorerTokens] = await Promise.all([
    readChainState(address),
    settle(explorerClient.address(address)),
    settle(explorerClient.transactions(address)),
    settle(explorerClient.tokenBalances(address)),
  ])

  const explorerOk = explorerAddress.ok || explorerTxs.ok
  const explorer: Observation["explorer"] = {
    status: explorerOk ? "ok" : "unavailable",
    ...normalizeExplorerAddress(explorerAddress.ok ? explorerAddress.value : null),
  }

  const activityItems = explorerTxs.ok
    ? normalizeTransactions(address, explorerTxs.value?.items ?? [])
    : null
  const tokens = explorerTokens.ok ? normalizeTokenBalances(explorerTokens.value ?? []) : null
  const kind: Observation["kind"] =
    chain.bytecodeSize > 0 && !chain.isDelegated ? "contract" : "wallet"

  const signals = analyzeSignals({
    kind,
    chain,
    explorer,
    activity: activityItems,
    now: Date.now(),
  })

  const canonical = canonicalReport({
    target: address,
    chainId: supportedChainId,
    kind,
    blockNumber: chain.blockNumber.toString(),
    nativeBalanceWei: chain.nativeBalanceWei.toString(),
    nonce: chain.nonce,
    bytecodeSize: chain.bytecodeSize,
    signals,
  })

  return {
    target: address,
    chainId: supportedChainId,
    kind,
    chain: {
      blockNumber: chain.blockNumber.toString(),
      nativeBalanceWei: chain.nativeBalanceWei.toString(),
      nonce: chain.nonce,
      bytecodeSize: chain.bytecodeSize,
      isDelegated: chain.isDelegated,
    },
    explorer,
    activity: activityItems ? summarizeActivity(activityItems) : null,
    tokens,
    signals,
    report: {
      version: REPORT_VERSION,
      canonical,
      hash: hashReport(canonical),
      maxSeverity: maxSeverityRank(signals),
    },
    observedAt: new Date().toISOString(),
    sources: { rpc: rpcHost, explorer: new URL(serverEnv.explorerApiUrl).host },
  }
}

/** `value: null` = the explorer answered 404 (never seen / not indexed), which is not an outage. */
type Settled<T> = { ok: true; value: T | null } | { ok: false; error: unknown }

async function settle<T>(promise: Promise<T>): Promise<Settled<T>> {
  try {
    return { ok: true, value: await promise }
  } catch (error) {
    if (error instanceof ExplorerNotFoundError) return { ok: true, value: null }
    return { ok: false, error }
  }
}
