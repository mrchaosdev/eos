import { supportedChainId } from "@/lib/chain/chains"
import type { AppErrorCode } from "@/lib/errors/app-error"

import { observeResponseSchema, type Observation } from "../schemas/observation"

export class ObserveRequestError extends Error {
  readonly code: AppErrorCode
  readonly requestId: string | undefined

  constructor(code: AppErrorCode, message: string, requestId?: string) {
    super(message)
    this.name = "ObserveRequestError"
    this.code = code
    this.requestId = requestId
  }
}

export async function requestObservation(
  address: `0x${string}`,
  signal?: AbortSignal,
): Promise<Observation> {
  let res: Response
  try {
    res = await fetch("/api/observe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ address, chainId: supportedChainId }),
      signal,
    })
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === "AbortError") throw cause
    throw new ObserveRequestError("RPC_UNAVAILABLE", "Network request to the EoS API failed")
  }

  const parsed = observeResponseSchema.safeParse(await res.json().catch(() => null))
  if (!parsed.success) {
    throw new ObserveRequestError("UNKNOWN", `Unexpected response (HTTP ${res.status})`)
  }
  if ("error" in parsed.data) {
    throw new ObserveRequestError(
      parsed.data.error.code,
      parsed.data.error.message,
      parsed.data.meta?.requestId,
    )
  }
  return parsed.data.data
}
