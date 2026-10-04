import "server-only"

import { createPublicClient, http } from "viem"

import { robinhoodTestnet } from "@/lib/chain/chains"
import { serverEnv } from "@/lib/env/server"

export const publicClient = createPublicClient({
  chain: robinhoodTestnet,
  transport: http(serverEnv.rpcUrl, { timeout: 8_000, retryCount: 1 }),
})

export const rpcHost = new URL(serverEnv.rpcUrl).host
