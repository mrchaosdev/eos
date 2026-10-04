import "server-only"

import { z } from "zod"

import { publicEnv } from "./public"

// Server-only overrides. A private RPC (e.g. a keyed provider URL) can be used for the
// observe service without ever reaching the browser.
const serverEnvSchema = z.object({
  rpcUrl: z.url(),
  explorerApiUrl: z.url(),
  observeRateLimitPerMinute: z.coerce.number().int().positive().default(30),
})

const emptyToUndefined = (v: string | undefined) => (v === "" ? undefined : v)

export const serverEnv = serverEnvSchema.parse({
  rpcUrl: emptyToUndefined(process.env.ROBINHOOD_TESTNET_RPC_URL) ?? publicEnv.rpcUrl,
  explorerApiUrl:
    emptyToUndefined(process.env.EXPLORER_API_URL) ?? `${publicEnv.explorerUrl}/api/v2`,
  observeRateLimitPerMinute: emptyToUndefined(process.env.OBSERVE_RATE_LIMIT_PER_MINUTE),
})
