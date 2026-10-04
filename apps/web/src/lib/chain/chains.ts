import { defineChain } from "viem"

import { publicEnv } from "@/lib/env/public"

// Verified against the live RPC (eth_chainId → 0xb626) and the official faucet's
// add-chain page. Override RPC / explorer through env, never inside components.
export const robinhoodTestnet = defineChain({
  id: 46_630,
  name: "Robinhood Chain Testnet",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: [publicEnv.rpcUrl] },
  },
  blockExplorers: {
    default: {
      name: "Robinhood Chain Explorer",
      url: publicEnv.explorerUrl,
      apiUrl: `${publicEnv.explorerUrl}/api`,
    },
  },
  testnet: true,
})

export const supportedChain = robinhoodTestnet
export const supportedChainId = robinhoodTestnet.id
export type SupportedChainId = typeof supportedChainId

export const NETWORK_LABEL = "Robinhood Testnet"

export const networkResources = {
  faucet: "https://faucet.testnet.chain.robinhood.com/",
  addChain: "https://faucet.testnet.chain.robinhood.com/add-chain",
} as const

export function isSupportedChainId(chainId: number | undefined): chainId is SupportedChainId {
  return chainId === supportedChainId
}
