import { supportedChain } from "./chains"

const base = supportedChain.blockExplorers.default.url.replace(/\/$/, "")

export const explorerUrls = {
  home: base,
  address: (address: string) => `${base}/address/${address}`,
  tx: (hash: string) => `${base}/tx/${hash}`,
  token: (address: string) => `${base}/token/${address}`,
  block: (block: bigint | number | string) => `${base}/block/${block.toString()}`,
} as const
