import "server-only"

import { erc20Abi, type Address } from "viem"

import { publicClient } from "@/server/chain/public-client"

export type TokenIdentity = {
  address: Address
  name: string
  symbol: string
  decimals: number
  totalSupply: string
  blockNumber: string
}

/** Reads the token straight from the chain. Returns null instead of inventing values. */
export async function readTokenIdentity(address: Address): Promise<TokenIdentity | null> {
  try {
    const blockNumber = await publicClient.getBlockNumber()
    const read = <T extends "name" | "symbol" | "decimals" | "totalSupply">(functionName: T) =>
      publicClient.readContract({ address, abi: erc20Abi, functionName, blockNumber })
    const [name, symbol, decimals, totalSupply] = await Promise.all([
      read("name"),
      read("symbol"),
      read("decimals"),
      read("totalSupply"),
    ])
    return {
      address,
      name,
      symbol,
      decimals,
      totalSupply: totalSupply.toString(),
      blockNumber: blockNumber.toString(),
    }
  } catch {
    return null
  }
}
