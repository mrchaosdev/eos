import { keccak256, stringToBytes } from "viem"
import { describe, expect, it } from "vitest"

import { canonicalReport, hashReport, type ReportFacts } from "@/features/observe/report"

const facts: ReportFacts = {
  target: "0xAbCdEf0123456789abcdef0123456789ABCDEF01",
  chainId: 46630,
  kind: "wallet",
  blockNumber: "128000000",
  nativeBalanceWei: "1000",
  nonce: 4,
  bytecodeSize: 0,
  signals: [
    { rule: "REPEATED_INTERACTION", severity: "low" },
    { rule: "HIGH_ACTIVITY", severity: "low" },
  ],
}

describe("canonical report", () => {
  it("is independent of address casing and signal order", () => {
    const a = canonicalReport(facts)
    const b = canonicalReport({
      ...facts,
      target: facts.target.toLowerCase() as `0x${string}`,
      signals: [...facts.signals].reverse(),
    })
    expect(a).toBe(b)
  })

  it("has a stable, documented shape", () => {
    expect(JSON.parse(canonicalReport(facts))).toEqual({
      v: 1,
      target: facts.target.toLowerCase(),
      chainId: 46630,
      kind: "wallet",
      block: "128000000",
      balance: "1000",
      nonce: 4,
      codeSize: 0,
      signals: ["HIGH_ACTIVITY:low", "REPEATED_INTERACTION:low"],
    })
  })

  it("hashes with keccak256 over UTF-8 bytes", () => {
    const canonical = canonicalReport(facts)
    expect(hashReport(canonical)).toBe(keccak256(stringToBytes(canonical)))
    expect(hashReport(canonical)).toMatch(/^0x[0-9a-f]{64}$/)
  })

  it("changes when a chain fact changes", () => {
    expect(hashReport(canonicalReport(facts))).not.toBe(
      hashReport(canonicalReport({ ...facts, nonce: 5 })),
    )
  })
})
