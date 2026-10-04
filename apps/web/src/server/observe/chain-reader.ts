import "server-only"

import type { Address } from "viem"

import { AppError } from "@/lib/errors/app-error"
import { publicClient } from "@/server/chain/public-client"

/** EIP-7702 delegation designator: 0xef0100 ‖ 20-byte address. */
const DELEGATION_PREFIX = "0xef0100"

export type ChainState = {
  blockNumber: bigint
  nativeBalanceWei: bigint
  nonce: number
  bytecodeSize: number
  isDelegated: boolean
}

/** Reads every fact at one pinned block so balance, nonce and code are consistent. */
export async function readChainState(address: Address): Promise<ChainState> {
  try {
    const blockNumber = await publicClient.getBlockNumber({ cacheTime: 0 })
    const [balance, nonce, code] = await Promise.all([
      publicClient.getBalance({ address, blockNumber }),
      publicClient.getTransactionCount({ address, blockNumber }),
      publicClient.getCode({ address, blockNumber }),
    ])
    const bytecode = code && code !== "0x" ? code : null
    return {
      blockNumber,
      nativeBalanceWei: balance,
      nonce,
      bytecodeSize: bytecode ? (bytecode.length - 2) / 2 : 0,
      isDelegated: bytecode?.toLowerCase().startsWith(DELEGATION_PREFIX) ?? false,
    }
  } catch (cause) {
    throw new AppError("RPC_UNAVAILABLE", "Robinhood Chain testnet RPC request failed", { cause })
  }
}
