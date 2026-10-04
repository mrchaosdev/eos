import { NextResponse, type NextRequest } from "next/server"

import { observeInputSchema } from "@/features/observe/schemas/observe-input"
import { isSupportedChainId } from "@/lib/chain/chains"
import { serverEnv } from "@/lib/env/server"
import { AppError, errorCopy } from "@/lib/errors/app-error"
import { logRequest } from "@/server/http/log"
import { clientKey, createRateLimiter } from "@/server/http/rate-limit"
import { observeTarget } from "@/server/observe/observe-service"

const limiter = createRateLimiter({
  limit: serverEnv.observeRateLimitPerMinute,
  windowMs: 60_000,
})

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID()
  const started = performance.now()
  const elapsed = () => Math.round(performance.now() - started)

  try {
    const rate = limiter(clientKey(request.headers))
    if (!rate.allowed) {
      throw new AppError("RATE_LIMITED", "Rate limit exceeded")
    }

    const body: unknown = await request.json().catch(() => null)
    const parsed = observeInputSchema.safeParse(body)
    if (!parsed.success) {
      throw new AppError("INVALID_ADDRESS", errorCopy.INVALID_ADDRESS.description)
    }
    if (!isSupportedChainId(parsed.data.chainId)) {
      throw new AppError("UNSUPPORTED_CHAIN", errorCopy.UNSUPPORTED_CHAIN.description)
    }

    const observation = await observeTarget(parsed.data.address)
    const durationMs = elapsed()
    logRequest({
      requestId,
      route: "/api/observe",
      operation: "observe",
      status: "ok",
      durationMs,
      chainId: parsed.data.chainId,
    })

    return NextResponse.json(
      { data: observation, meta: { observedAt: observation.observedAt, requestId, durationMs } },
      { headers: { "cache-control": "no-store" } },
    )
  } catch (error) {
    const appError =
      error instanceof AppError
        ? error
        : new AppError("UNKNOWN", "Unexpected error", { cause: error })
    logRequest(
      {
        requestId,
        route: "/api/observe",
        operation: "observe",
        status: "error",
        durationMs: elapsed(),
        errorCode: appError.code,
      },
      appError.cause ?? appError,
    )
    return NextResponse.json(
      { error: { code: appError.code, message: appError.message }, meta: { requestId } },
      { status: appError.status, headers: { "cache-control": "no-store" } },
    )
  }
}
