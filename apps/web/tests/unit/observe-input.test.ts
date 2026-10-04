import { describe, expect, it } from "vitest"

import { observeInputSchema, parseTargetAddress } from "@/features/observe/schemas/observe-input"

describe("observe input", () => {
  it("normalizes lowercase addresses to checksum form", () => {
    expect(parseTargetAddress("0x33e4191705c386532ba27cbf171db86919200b94")).toBe(
      "0x33e4191705c386532ba27cBF171Db86919200B94",
    )
  })

  it("trims whitespace", () => {
    expect(parseTargetAddress("  0x33e4191705c386532ba27cBF171Db86919200B94 \n")).not.toBeNull()
  })

  it.each([
    "",
    "0x123",
    "hello",
    "0x33e4191705c386532ba27cBF171Db86919200B9Z",
    "33e4191705c386532ba27cBF171Db86919200B94",
  ])("rejects %j", (value) => {
    expect(parseTargetAddress(value)).toBeNull()
  })

  it("defaults the chain to Robinhood testnet", () => {
    const parsed = observeInputSchema.parse({
      address: "0x33e4191705c386532ba27cBF171Db86919200B94",
    })
    expect(parsed.chainId).toBe(46630)
  })
})
