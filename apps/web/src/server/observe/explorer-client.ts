import "server-only"

import type { z } from "zod"

import { serverEnv } from "@/lib/env/server"

import {
  explorerAddressSchema,
  explorerSmartContractSchema,
  explorerStatsSchema,
  explorerTokenBalancesSchema,
  explorerTransactionsChartSchema,
  explorerTransactionsPageSchema,
} from "./explorer-schemas"

const EXPLORER_TIMEOUT_MS = 6_000

/** Fixed endpoint set only — the client never controls the upstream path. */
async function getJson<T extends z.ZodType>(
  path: string,
  schema: T,
  init?: { revalidate?: number },
): Promise<z.infer<T>> {
  const res = await fetch(`${serverEnv.explorerApiUrl}${path}`, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(EXPLORER_TIMEOUT_MS),
    ...(init?.revalidate !== undefined
      ? { next: { revalidate: init.revalidate } }
      : { cache: "no-store" as const }),
  })
  if (res.status === 404) throw new ExplorerNotFoundError(path)
  if (!res.ok) throw new Error(`Explorer ${path} responded ${res.status}`)
  return schema.parse(await res.json())
}

export class ExplorerNotFoundError extends Error {
  constructor(path: string) {
    super(`Explorer has no record for ${path}`)
    this.name = "ExplorerNotFoundError"
  }
}

export const explorerClient = {
  address: (address: string) => getJson(`/addresses/${address}`, explorerAddressSchema),
  transactions: (address: string) =>
    getJson(`/addresses/${address}/transactions`, explorerTransactionsPageSchema),
  tokenBalances: (address: string) =>
    getJson(`/addresses/${address}/token-balances`, explorerTokenBalancesSchema),
  stats: () => getJson("/stats", explorerStatsSchema, { revalidate: 30 }),
  /** The latest page (50) of validated transactions across the whole network. */
  latestTransactions: () =>
    getJson("/transactions?filter=validated", explorerTransactionsPageSchema, {
      revalidate: 15,
    }),
  smartContract: (address: string) =>
    getJson(`/smart-contracts/${address}`, explorerSmartContractSchema, { revalidate: 3600 }),
  transactionsChart: () =>
    getJson("/stats/charts/transactions", explorerTransactionsChartSchema, { revalidate: 600 }),
}
