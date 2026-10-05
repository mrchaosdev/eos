import { z } from "zod"

// Blockscout API v2 shapes, kept lenient: the explorer adds fields between releases and
// several values are null while indexing catches up.
const addressRef = z.object({
  hash: z.string(),
  is_contract: z.boolean().nullish(),
  name: z.string().nullish(),
})

export const explorerAddressSchema = z.object({
  hash: z.string(),
  is_contract: z.boolean().nullish(),
  is_verified: z.boolean().nullish(),
  is_scam: z.boolean().nullish(),
  name: z.string().nullish(),
  proxy_type: z.string().nullish(),
  creator_address_hash: z.string().nullish(),
  creation_transaction_hash: z.string().nullish(),
  token: z
    .object({
      name: z.string().nullish(),
      symbol: z.string().nullish(),
      type: z.string().nullish(),
      holders_count: z.string().nullish(),
      holders: z.string().nullish(),
    })
    .nullish(),
})

export const explorerTransactionSchema = z.object({
  hash: z.string(),
  timestamp: z.string().nullish(),
  block_number: z.number().nullish(),
  from: addressRef,
  to: addressRef.nullish(),
  value: z.string().nullish(),
  method: z.string().nullish(),
  status: z.string().nullish(),
  result: z.string().nullish(),
  created_contract: addressRef.nullish(),
})

export const explorerTransactionsPageSchema = z.object({
  items: z.array(explorerTransactionSchema),
})

/** `/smart-contracts/{address}`: verified source and compiler metadata. */
export const explorerSmartContractSchema = z.object({
  name: z.string().nullish(),
  is_verified: z.boolean().nullish(),
  is_fully_verified: z.boolean().nullish(),
  language: z.string().nullish(),
  compiler_version: z.string().nullish(),
  optimization_enabled: z.boolean().nullish(),
  optimization_runs: z.number().nullish(),
  evm_version: z.string().nullish(),
  license_type: z.string().nullish(),
  verified_at: z.string().nullish(),
  file_path: z.string().nullish(),
  source_code: z.string().nullish(),
  proxy_type: z.string().nullish(),
})

/** `/stats/charts/transactions`: daily transaction counts, newest first. */
export const explorerTransactionsChartSchema = z.object({
  chart_data: z.array(z.object({ date: z.string(), transactions_count: z.number() })),
})

export const explorerTokenBalancesSchema = z.array(
  z.object({
    token: z.object({
      address_hash: z.string().nullish(),
      address: z.string().nullish(),
      name: z.string().nullish(),
      symbol: z.string().nullish(),
      decimals: z.string().nullish(),
      type: z.string(),
    }),
    value: z.string().nullish(),
  }),
)

export const explorerStatsSchema = z.object({
  total_blocks: z.string().nullish(),
  total_transactions: z.string().nullish(),
  total_addresses: z.string().nullish(),
  transactions_today: z.string().nullish(),
  average_block_time: z.number().nullish(),
  gas_prices: z
    .object({
      slow: z.number().nullish(),
      average: z.number().nullish(),
      fast: z.number().nullish(),
    })
    .nullish(),
})

export type ExplorerAddress = z.infer<typeof explorerAddressSchema>
export type ExplorerTransaction = z.infer<typeof explorerTransactionSchema>
export type ExplorerTokenBalances = z.infer<typeof explorerTokenBalancesSchema>
export type ExplorerStats = z.infer<typeof explorerStatsSchema>
export type ExplorerTransactionsChart = z.infer<typeof explorerTransactionsChartSchema>
export type ExplorerSmartContract = z.infer<typeof explorerSmartContractSchema>
