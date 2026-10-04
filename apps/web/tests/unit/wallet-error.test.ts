import { BaseError, UserRejectedRequestError } from "viem"
import { describe, expect, it } from "vitest"

import { classifyWalletError } from "@/lib/errors/wallet-error"

describe("wallet error classification", () => {
  it("recognises a user rejection wrapped by viem", () => {
    const error = new BaseError("Request failed", {
      cause: new UserRejectedRequestError(new Error("denied")),
    })
    expect(classifyWalletError(error).code).toBe("WALLET_REJECTED")
  })

  it("recognises raw EIP-1193 4001 errors", () => {
    expect(classifyWalletError({ code: 4001, message: "User rejected" }).code).toBe(
      "WALLET_REJECTED",
    )
  })

  it("falls back to UNKNOWN", () => {
    expect(classifyWalletError(new Error("boom"))).toEqual({ code: "UNKNOWN", detail: "boom" })
  })
})
