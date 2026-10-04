import { BaseError, ContractFunctionRevertedError, UserRejectedRequestError } from "viem"

import type { AppErrorCode } from "./app-error"

export type WalletErrorInfo = {
  code: AppErrorCode
  /** Short technical detail for the collapsible section. */
  detail: string
}

/** Maps viem/wagmi errors from wallet interactions to the app error model. */
export function classifyWalletError(error: unknown): WalletErrorInfo {
  if (error instanceof BaseError) {
    const rejected = error.walk((e) => e instanceof UserRejectedRequestError)
    if (rejected) return { code: "WALLET_REJECTED", detail: error.shortMessage }

    const reverted = error.walk((e) => e instanceof ContractFunctionRevertedError)
    if (reverted instanceof ContractFunctionRevertedError) {
      const reason = reverted.data?.errorName ?? reverted.reason ?? reverted.shortMessage
      return { code: "TX_REVERTED", detail: reason }
    }

    if (error.name === "ChainMismatchError" || error.name === "SwitchChainNotSupportedError") {
      return { code: "UNSUPPORTED_CHAIN", detail: error.shortMessage }
    }

    if (error.name === "HttpRequestError" || error.name === "TimeoutError") {
      return { code: "RPC_UNAVAILABLE", detail: error.shortMessage }
    }

    return { code: "UNKNOWN", detail: error.shortMessage }
  }

  // EIP-1193 code 4001 = user rejected, from wallets that bypass viem's error wrapping.
  if (isRecord(error) && error.code === 4001) {
    return { code: "WALLET_REJECTED", detail: String(error.message ?? "User rejected") }
  }

  return { code: "UNKNOWN", detail: error instanceof Error ? error.message : String(error) }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}
