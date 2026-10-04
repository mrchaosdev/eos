export const appErrorCodes = [
  "INVALID_ADDRESS",
  "UNSUPPORTED_CHAIN",
  "RPC_UNAVAILABLE",
  "RATE_LIMITED",
  "WALLET_REJECTED",
  "TX_REVERTED",
  "UNKNOWN",
] as const

export type AppErrorCode = (typeof appErrorCodes)[number]

export class AppError extends Error {
  readonly code: AppErrorCode
  readonly status: number

  constructor(code: AppErrorCode, message: string, options?: { status?: number; cause?: unknown }) {
    super(message, { cause: options?.cause })
    this.name = "AppError"
    this.code = code
    this.status = options?.status ?? defaultStatus[code]
  }
}

const defaultStatus: Record<AppErrorCode, number> = {
  INVALID_ADDRESS: 400,
  UNSUPPORTED_CHAIN: 400,
  RPC_UNAVAILABLE: 502,
  RATE_LIMITED: 429,
  WALLET_REJECTED: 400,
  TX_REVERTED: 400,
  UNKNOWN: 500,
}

/** Human copy for each code. The UI never shows raw stack traces as the headline. */
export const errorCopy: Record<AppErrorCode, { title: string; description: string }> = {
  INVALID_ADDRESS: {
    title: "THAT IS NOT A TARGET.",
    description: "Address is not valid for the selected network.",
  },
  UNSUPPORTED_CHAIN: {
    title: "WRONG NETWORK.",
    description: "EoS observes Robinhood Chain testnet (chain 46630) only.",
  },
  RPC_UNAVAILABLE: {
    title: "THE EYE LOST THE SIGNAL.",
    description: "RPC request failed before the target could be resolved.",
  },
  RATE_LIMITED: {
    title: "THE EYE NEEDS A MOMENT.",
    description: "Too many observations in a short time. Wait a minute and retry.",
  },
  WALLET_REJECTED: {
    title: "REQUEST DECLINED.",
    description: "The request was rejected in your wallet. Nothing was signed or sent.",
  },
  TX_REVERTED: {
    title: "TRANSACTION REVERTED.",
    description: "The network rejected the transaction. No state was changed.",
  },
  UNKNOWN: {
    title: "THE EYE LOST THE SIGNAL.",
    description: "An unexpected error interrupted the observation.",
  },
}

export function isAppErrorCode(value: unknown): value is AppErrorCode {
  return typeof value === "string" && (appErrorCodes as readonly string[]).includes(value)
}
