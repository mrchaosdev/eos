import { describe, expect, it } from "vitest"

import {
  ARBOS_SYSTEM_ADDRESS,
  deriveNetworkSignals,
  normalizeNetworkTransactions,
  summarizeDailyTransactions,
} from "@/server/network/normalize-network"
import type { ExplorerTransaction } from "@/server/observe/explorer-schemas"

const a = "0x1111111111111111111111111111111111111111"
const b = "0x2222222222222222222222222222222222222222"
const hash = `0x${"ab".repeat(32)}`

const raw = (overrides: Partial<ExplorerTransaction>): ExplorerTransaction => ({
  hash,
  timestamp: "2026-10-04T10:00:00Z",
  block_number: 1,
  from: { hash: a, is_contract: false },
  to: { hash: b, is_contract: true, name: "Router" },
  value: "0",
  method: "swap",
  status: "ok",
  created_contract: null,
  ...overrides,
})

describe("normalizeNetworkTransactions", () => {
  it("classifies contract calls, plain transfers and contract creation", () => {
    const [call, transfer, create] = normalizeNetworkTransactions([
      raw({}),
      raw({ to: { hash: b, is_contract: false }, value: "1000", method: null }),
      raw({ to: null, created_contract: { hash: b } }),
    ])
    expect(call).toMatchObject({ kind: "call", method: "swap", toName: "Router" })
    expect(transfer).toMatchObject({ kind: "transfer", valueWei: "1000" })
    expect(create).toMatchObject({ kind: "create", to: null })
  })

  it("maps explorer status and drops malformed rows", () => {
    const items = normalizeNetworkTransactions([
      raw({ status: "error" }),
      raw({ hash: "0xshort" }),
      raw({ from: { hash: "not-an-address" } }),
    ])
    expect(items).toHaveLength(1)
    expect(items[0]!.status).toBe("failed")
  })
})

describe("ArbOS system transactions", () => {
  it("are dropped from network activity", () => {
    const items = normalizeNetworkTransactions([
      raw({ from: { hash: ARBOS_SYSTEM_ADDRESS }, method: "startBlock" }),
      raw({}),
    ])
    expect(items).toHaveLength(1)
    expect(items[0]!.from).not.toBe(ARBOS_SYSTEM_ADDRESS)
  })
})

describe("deriveNetworkSignals", () => {
  const thresholds = {
    largeTransferWei: 10n ** 18n,
    valueTransferMinWei: 10n ** 16n,
    repeatedInteraction: 3,
    hotContractMin: 99,
  }
  const tx = (i: number, overrides: Partial<ExplorerTransaction> = {}) =>
    raw({
      hash: `0x${i.toString(16).padStart(64, "0")}`,
      timestamp: `2026-10-04T10:00:0${i}Z`,
      ...overrides,
    })

  it("flags large transfers, deployments, failures and repeated senders, newest first", () => {
    const items = normalizeNetworkTransactions([
      tx(1, { value: (2n * 10n ** 18n).toString() }),
      tx(2, { to: null, created_contract: { hash: b } }),
      tx(3, { status: "error" }),
      tx(4, { from: { hash: b } }),
    ])
    const signals = deriveNetworkSignals(items, thresholds)
    expect(signals.map((s) => s.kind)).toEqual([
      "failed",
      "contract-created",
      "large-transfer",
      "repeated-sender",
    ])
    expect(signals.find((s) => s.kind === "large-transfer")!.detail).toBe("2 ETH")
    expect(signals.find((s) => s.kind === "repeated-sender")).toMatchObject({
      address: a,
      hash: null,
      detail: "3 of 4 sampled transactions",
    })
  })

  it("separates value transfers from large ones and finds busy contracts", () => {
    const items = normalizeNetworkTransactions([
      tx(1, { value: (5n * 10n ** 16n).toString() }),
      tx(2, { from: { hash: b } }),
    ])
    const signals = deriveNetworkSignals(items, {
      ...thresholds,
      repeatedInteraction: 99,
      hotContractMin: 2,
    })
    expect(signals.map((s) => s.kind)).toEqual(["value-transfer", "hot-contract"])
    expect(signals[0]!.detail).toBe("0.05 ETH")
    expect(signals[1]).toMatchObject({
      title: "Busy contract · Router",
      address: b,
      detail: "2 of 2 sampled calls",
    })
  })

  it("returns nothing for a quiet sample", () => {
    expect(deriveNetworkSignals(normalizeNetworkTransactions([tx(1)]), thresholds)).toEqual([])
  })
})

describe("summarizeDailyTransactions", () => {
  it("orders oldest → newest, keeps the last N days and computes the day-over-day change", () => {
    const summary = summarizeDailyTransactions(
      {
        chart_data: [
          { date: "2026-10-03", transactions_count: 150 },
          { date: "2026-10-01", transactions_count: 50 },
          { date: "2026-10-02", transactions_count: 100 },
        ],
      },
      2,
    )
    expect(summary.days.map((d) => d.date)).toEqual(["2026-10-02", "2026-10-03"])
    expect(summary.changePct).toBe(50)
  })

  it("returns no change when there is nothing to compare", () => {
    expect(summarizeDailyTransactions({ chart_data: [] }).changePct).toBeNull()
  })
})
