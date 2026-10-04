import { eosRegistryAbi } from "@eos/contracts/abi"
import deployment from "@eos/contracts/deployments/46630.json"
import { getAddress, type Address } from "viem"

import { supportedChainId } from "@/lib/chain/chains"

// The deployment file in packages/contracts is the single source of truth for the
// registry address; `pnpm --filter @eos/contracts deploy:testnet` writes it.
const registryAddress: Address | null =
  deployment.chainId === supportedChainId && typeof deployment.EoSRegistry === "string"
    ? getAddress(deployment.EoSRegistry)
    : null

export const eosRegistry = {
  abi: eosRegistryAbi,
  address: registryAddress,
  chainId: supportedChainId,
  deployTx: typeof deployment.deployTx === "string" ? deployment.deployTx : null,
} as const

export const isRegistryDeployed = registryAddress !== null
