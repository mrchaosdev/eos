import { describe, expect, it } from "vitest"

import {
  analyzeSignals,
  maxSeverityRank,
  type SignalInput,
} from "@/features/observe/signals/engine"
import { signalThresholds } from "@/features/observe/signals/catalog"

import { OTHER, THIRD, tx } from "../fixtures/activity"

const NOW = new Date("2026-10-04T12:30:00.000Z").getTime()

function input(overrides: Partial<SignalInput> = {}): SignalInput {
  return {
    kind: "wallet",
    chain: { nativeBalanceWei: 0n, nonce: 3, bytecodeSize: 0, isDelegated: false },
    explorer: { status: "ok", isVerified: null, isScam: false, proxyType: null },
    activity: [],
    now: NOW,
    ...overrides,
  }
}

const rules = (i: SignalInput) => analyzeSignals(i).map((s) => s.rule)

describe("signal engine", () => {
  it("flags a fresh address as having no observable activity", () => {
    expect(
      rules(
        input({ chain: { nativeBalanceWei: 0n, nonce: 0, bytecodeSize: 0, isDelegated: false } }),
      ),
    ).toEqual(["NO_ACTIVITY"])
  })

  it("does not claim NO_ACTIVITY when the explorer was unavailable", () => {
    const result = rules(
      input({
        chain: { nativeBalanceWei: 0n, nonce: 0, bytecodeSize: 0, isDelegated: false },
        explorer: { status: "unavailable", isVerified: null, isScam: null, proxyType: null },
        activity: null,
      }),
    )
    expect(result).not.toContain("NO_ACTIVITY")
  })

  it("detects a burst of transactions inside the window", () => {
    const base = new Date("2026-10-04T12:00:00.000Z").getTime()
    const activity = Array.from({ length: signalThresholds.burstCount }, (_, i) =>
      tx({
        timestamp: new Date(base + i * 10_000).toISOString(),
        counterparty: i % 2 ? OTHER : THIRD,
      }),
    )
    const burst = analyzeSignals(input({ activity })).find((s) => s.rule === "UNUSUAL_BURST")
    expect(burst?.severity).toBe("medium")
    expect(burst?.evidence.find((e) => e.label === "Transactions in window")?.value).toBe("5")
  })

  it("ignores activity spread wider than the burst window", () => {
    const base = new Date("2026-10-04T10:00:00.000Z").getTime()
    const activity = Array.from({ length: 6 }, (_, i) =>
      tx({ timestamp: new Date(base + i * 120_000).toISOString() }),
    )
    expect(rules(input({ activity }))).not.toContain("UNUSUAL_BURST")
  })

  it("flags transfers of at least 1 ETH and reports the largest", () => {
    const activity = [
      tx({ valueWei: (10n ** 18n).toString() }),
      tx({ valueWei: (3n * 10n ** 18n).toString() }),
    ]
    const signal = analyzeSignals(input({ activity })).find((s) => s.rule === "LARGE_TRANSFER")
    expect(signal?.evidence[0]?.value).toBe("3 ETH")
  })

  it("flags transfers relative to a small balance", () => {
    const activity = [tx({ valueWei: (5n * 10n ** 16n).toString() })] // 0.05 ETH
    expect(
      rules(
        input({
          activity,
          chain: {
            nativeBalanceWei: 8n * 10n ** 16n,
            nonce: 1,
            bytecodeSize: 0,
            isDelegated: false,
          },
        }),
      ),
    ).toContain("LARGE_TRANSFER")
  })

  it("detects repeated interaction with one counterparty", () => {
    const activity = Array.from({ length: signalThresholds.repeatedInteraction }, (_, i) =>
      tx({ timestamp: new Date(NOW - (i + 1) * 3_600_000).toISOString() }),
    )
    expect(rules(input({ activity }))).toContain("REPEATED_INTERACTION")
  })

  it("detects a new counterparty only with enough history", () => {
    const history = Array.from({ length: 4 }, (_, i) =>
      tx({ timestamp: new Date(NOW - (i + 2) * 3_600_000).toISOString() }),
    )
    const latest = tx({
      counterparty: THIRD,
      to: THIRD,
      timestamp: new Date(NOW - 60_000).toISOString(),
    })
    expect(rules(input({ activity: [latest, ...history] }))).toContain("NEW_COUNTERPARTY")
    expect(rules(input({ activity: [latest, ...history.slice(0, 2)] }))).not.toContain(
      "NEW_COUNTERPARTY",
    )
  })

  it("flags unverified contracts and proxies from explorer metadata", () => {
    const result = rules(
      input({
        kind: "contract",
        chain: { nativeBalanceWei: 0n, nonce: 1, bytecodeSize: 900, isDelegated: false },
        explorer: { status: "ok", isVerified: false, isScam: false, proxyType: "eip1967" },
      }),
    )
    expect(result).toEqual(expect.arrayContaining(["UNVERIFIED_CONTRACT", "PROXY_CONTRACT"]))
  })

  it("only raises high severity for an explorer reputation flag, and sorts it first", () => {
    const signals = analyzeSignals(
      input({
        explorer: { status: "ok", isVerified: null, isScam: true, proxyType: null },
        chain: { nativeBalanceWei: 0n, nonce: 2000, bytecodeSize: 0, isDelegated: false },
      }),
    )
    expect(signals[0]?.rule).toBe("EXPLORER_FLAG")
    expect(maxSeverityRank(signals)).toBe(3)
  })

  it("counts failed transactions and contract creations", () => {
    const activity = [
      tx({ status: "failed" }),
      tx({ status: "failed" }),
      tx({ status: "failed" }),
      tx({ createdContract: THIRD, to: null, counterparty: null }),
    ]
    expect(rules(input({ activity }))).toEqual(
      expect.arrayContaining(["FAILED_TRANSACTIONS", "CONTRACT_CREATION"]),
    )
  })
})
