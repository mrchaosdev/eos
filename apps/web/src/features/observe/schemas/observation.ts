import { z } from "zod"

import { appErrorCodes } from "@/lib/errors/app-error"

const address = z.string().regex(/^0x[a-fA-F0-9]{40}$/) as unknown as z.ZodType<`0x${string}`>
const hex = z.string().regex(/^0x[a-fA-F0-9]*$/) as unknown as z.ZodType<`0x${string}`>
/** Base-unit integer encoded as a decimal string (bigints do not survive JSON). */
const uintString = z.string().regex(/^\d+$/)

export const signalSeveritySchema = z.enum(["info", "low", "medium", "high"])

export const evidenceSchema = z.object({
  label: z.string(),
  value: z.string(),
  kind: z.enum(["text", "tx", "address"]),
})

export const signalSchema = z.object({
  id: z.string(),
  rule: z.string(),
  severity: signalSeveritySchema,
  title: z.string(),
  explanation: z.string(),
  evidence: z.array(evidenceSchema),
})

export const activityItemSchema = z.object({
  hash: hex,
  timestamp: z.string().nullable(),
  blockNumber: z.number().nullable(),
  direction: z.enum(["out", "in", "self"]),
  from: address,
  to: address.nullable(),
  counterparty: address.nullable(),
  counterpartyName: z.string().nullable(),
  counterpartyIsContract: z.boolean(),
  valueWei: uintString,
  method: z.string().nullable(),
  status: z.enum(["success", "failed", "pending"]),
  createdContract: address.nullable(),
})

export const tokenHoldingSchema = z.object({
  address,
  name: z.string().nullable(),
  symbol: z.string().nullable(),
  decimals: z.number().int().nullable(),
  type: z.string(),
  balance: uintString,
})

export const observationSchema = z.object({
  target: address,
  chainId: z.number().int(),
  kind: z.enum(["wallet", "contract"]),
  /** Facts read directly from the RPC at `blockNumber` — the source of truth. */
  chain: z.object({
    blockNumber: uintString,
    nativeBalanceWei: uintString,
    nonce: z.number().int().nonnegative(),
    bytecodeSize: z.number().int().nonnegative(),
    isDelegated: z.boolean(),
  }),
  /** Indexed metadata from the explorer API; may lag the chain or be unavailable. */
  explorer: z.object({
    status: z.enum(["ok", "unavailable"]),
    name: z.string().nullable(),
    isVerified: z.boolean().nullable(),
    isScam: z.boolean().nullable(),
    proxyType: z.string().nullable(),
    creatorAddress: address.nullable(),
    creationTxHash: hex.nullable(),
    token: z
      .object({
        name: z.string().nullable(),
        symbol: z.string().nullable(),
        type: z.string(),
        holders: z.string().nullable(),
      })
      .nullable(),
  }),
  activity: z
    .object({
      items: z.array(activityItemSchema),
      sampleSize: z.number().int(),
      counterparties: z.number().int(),
      contractsInteracted: z.number().int(),
      firstSeenInSample: z.string().nullable(),
      lastSeenInSample: z.string().nullable(),
    })
    .nullable(),
  tokens: z.array(tokenHoldingSchema).nullable(),
  signals: z.array(signalSchema),
  report: z.object({
    version: z.literal(1),
    canonical: z.string(),
    hash: hex,
    maxSeverity: z.number().int().min(0).max(3),
  }),
  observedAt: z.string(),
  sources: z.object({ rpc: z.string(), explorer: z.string() }),
})

export const observeResponseSchema = z.union([
  z.object({
    data: observationSchema,
    meta: z.object({ observedAt: z.string(), requestId: z.string(), durationMs: z.number() }),
  }),
  z.object({
    error: z.object({ code: z.enum(appErrorCodes), message: z.string() }),
    meta: z.object({ requestId: z.string() }).optional(),
  }),
])

export type SignalSeverity = z.infer<typeof signalSeveritySchema>
export type Evidence = z.infer<typeof evidenceSchema>
export type Signal = z.infer<typeof signalSchema>
export type ActivityItem = z.infer<typeof activityItemSchema>
export type TokenHolding = z.infer<typeof tokenHoldingSchema>
export type Observation = z.infer<typeof observationSchema>
